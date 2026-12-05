'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  getWixClient,
  getWixClientWithSession,
  WIX_STORES_APP_ID,
} from '@/lib/wix-server';
import { DEFAULT_LOCALE, isLocale, type Locale } from '@/lib/i18n';

type OptionSelection = Record<string, string>;

function cartPath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/cart' : `/${locale}/cart`;
}

export async function addToCart(
  productId: string,
  quantity: number = 1,
  selectedOptions?: OptionSelection,
  locale: string = DEFAULT_LOCALE,
) {
  const loc = isLocale(locale) ? locale : DEFAULT_LOCALE;
  await addLine(productId, quantity, selectedOptions, loc);
  redirect(cartPath(loc));
}

/** Add without leaving the page: returns the new cart quantity (header badge + toast). */
export async function addToCartInline(
  productId: string,
  quantity: number = 1,
  selectedOptions?: OptionSelection,
  locale: string = DEFAULT_LOCALE,
): Promise<{ ok: boolean; count: number }> {
  const loc = isLocale(locale) ? locale : DEFAULT_LOCALE;
  try {
    const count = await addLine(productId, quantity, selectedOptions, loc);
    return { ok: count > 0, count };
  } catch {
    return { ok: false, count: 0 };
  }
}

async function addLine(
  productId: string,
  quantity: number,
  selectedOptions: OptionSelection | undefined,
  locale: Locale,
): Promise<number> {
  const loc = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const client = await getWixClientWithSession(loc);

  // If the caller passed explicit options (from variant selector) use those.
  // Otherwise, resolve defaults by looking up the product — Wix silently
  // no-ops adds when a product has productOptions and none are passed.
  let options: OptionSelection = { ...(selectedOptions ?? {}) };
  if (Object.keys(options).length === 0) {
    const found = await client.products
      .queryProducts()
      .eq('_id', productId)
      .limit(1)
      .find();
    const product = found.items?.[0];
    for (const opt of product?.productOptions ?? []) {
      const name = opt.name;
      const firstChoice = opt.choices?.[0]?.value;
      if (name && firstChoice) options[name] = firstChoice;
    }
  }

  // Products that manage variants (e.g. Double Torx + line cutter: Modèle × Couleur) are only
  // accepted by Wix with the variant GUID — the option names alone add nothing (silently).
  let variantId: string | undefined;
  if (Object.keys(options).length > 0) {
    const found = await client.products.queryProducts().eq('_id', productId).limit(1).find();
    const product = found.items?.[0] as
      | { manageVariants?: boolean; variants?: Array<{ _id?: string; choices?: Record<string, string> }> }
      | undefined;
    if (product?.manageVariants) {
      const norm = (x: string) => x.normalize('NFC');
      const v = product.variants?.find((vr) =>
        Object.entries(options).every(([k, val]) => {
          const c = vr.choices ?? {};
          const key = Object.keys(c).find((ck) => norm(ck) === norm(k));
          return key !== undefined && norm(c[key]) === norm(val);
        }),
      );
      variantId = v?._id ?? undefined;
    }
  }

  await client.currentCart.addToCurrentCart({
    lineItems: [
      {
        catalogReference: {
          appId: WIX_STORES_APP_ID,
          catalogItemId: productId,
          options:
            Object.keys(options).length > 0
              ? variantId
                ? { variantId, options }
                : { options }
              : undefined,
        },
        quantity,
      },
    ],
  });

  revalidatePath('/', 'layout');
  const cart = await client.currentCart.getCurrentCart().catch(() => null);
  return (cart?.lineItems ?? []).reduce((sum, li) => sum + (li.quantity ?? 0), 0);
}

export async function removeItem(lineItemId: string) {
  const { client } = await getWixClient();
  await client.currentCart.removeLineItemsFromCurrentCart([lineItemId]);
  revalidatePath('/', 'layout');
}

export async function updateQty(lineItemId: string, quantity: number) {
  const { client } = await getWixClient();
  await client.currentCart.updateCurrentCartLineItemQuantity([
    { _id: lineItemId, quantity },
  ]);
  revalidatePath('/', 'layout');
}
