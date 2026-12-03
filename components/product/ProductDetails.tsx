'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import ProductGallery from './ProductGallery';
import ProductBuyBox, { type ProductOption } from './ProductBuyBox';
import type { Locale } from '@/lib/i18n';

type Media = { url: string; alt?: string; type?: 'image' | 'video'; poster?: string };

type Ctx = {
  selected: Record<string, string>;
  setSelected: (next: Record<string, string>) => void;
  activeImages: Media[];
  visibleOptions: ProductOption[];
};

const VariantCtx = createContext<Ctx | null>(null);

function useVariant() {
  const ctx = useContext(VariantCtx);
  if (!ctx) throw new Error('useVariant must be used inside VariantProvider');
  return ctx;
}

export function VariantProvider({
  options,
  productImages,
  choiceImages,
  combos,
  children,
}: {
  options: ProductOption[];
  productImages: Media[];
  /** Per-choice image sets, keyed by choice value (e.g. "Jaune-Orange"). */
  choiceImages: Record<string, Media[]>;
  /** Allowed combinations (values in option order). When set, a choice is only offered
   *  if it fits the choices picked in the options before it; images may be keyed "a|b". */
  combos?: string[][];
  children: React.ReactNode;
}) {
  const names = options.map((o) => o.name);
  const fix = (sel: Record<string, string>) => {
    if (!combos) return sel;
    const out = { ...sel };
    for (let k = 1; k < names.length; k++) {
      const fits = (v: string) =>
        combos.some((c) => c[k] === v && names.slice(0, k).every((n, i) => c[i] === out[n]));
      if (!fits(out[names[k]])) {
        const alt = combos.find((c) => names.slice(0, k).every((n, i) => c[i] === out[n]));
        if (alt) out[names[k]] = alt[k];
      }
    }
    return out;
  };
  const [selected, setRaw] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const opt of options) {
      if (opt.choices[0]?.value) init[opt.name] = opt.choices[0].value;
    }
    return fix(init);
  });
  const setSelected = (next: Record<string, string>) => setRaw(fix(next));
  const visibleOptions = useMemo<ProductOption[]>(
    () =>
      !combos
        ? options
        : options.map((o, k) =>
            k === 0
              ? o
              : {
                  ...o,
                  choices: o.choices.filter((ch) =>
                    combos.some((c) => c[k] === ch.value && names.slice(0, k).every((n, i) => c[i] === selected[n])),
                  ),
                },
          ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [options, combos, selected],
  );

  const activeImages = useMemo<Media[]>(() => {
    const combo = choiceImages[names.map((n) => selected[n]).join('|')];
    if (combo && combo.length > 0) return combo;
    for (const value of Object.values(selected)) {
      const imgs = choiceImages[value];
      if (imgs && imgs.length > 0) return imgs;
    }
    return productImages;
  }, [selected, choiceImages, productImages]);

  const value = useMemo<Ctx>(
    () => ({ selected, setSelected, activeImages, visibleOptions }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selected, activeImages, visibleOptions],
  );

  return <VariantCtx.Provider value={value}>{children}</VariantCtx.Provider>;
}

export function GalleryConnected({ productName }: { productName: string }) {
  const { activeImages } = useVariant();
  return <ProductGallery images={activeImages} productName={productName} />;
}

export function BuyBoxConnected({
  productId,
  options,
  locale,
  labels,
}: {
  productId: string;
  options: ProductOption[];
  locale: Locale;
  labels: {
    color: string;
    size: string;
    quantity: string;
    addToCart: string;
    adding: string;
  };
}) {
  const { selected, setSelected, visibleOptions } = useVariant();
  void options;
  return (
    <ProductBuyBox
      productId={productId}
      options={visibleOptions}
      locale={locale}
      labels={labels}
      selected={selected}
      onSelectedChange={setSelected}
    />
  );
}
