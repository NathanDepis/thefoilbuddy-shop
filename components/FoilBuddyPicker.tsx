'use client';

import { useState } from 'react';
import Link from 'next/link';
import { addToCart } from '@/app/[locale]/shop/actions';
import type { Locale } from '@/lib/i18n';

export type PickerChoice = { value: string; label: string; image?: string; colors?: [string, string] };
export type PickerOption = { name: string; label: string; choices: PickerChoice[] };
export type PickerModel = {
  id: string;
  slug: string;
  label: string;
  sub: string;
  price: string;
  image?: string;
  href: string;
  options: PickerOption[];
};

type Labels = {
  title: string;
  from: string;
  fromPrice: string;
  pitch: string;
  model: string;
  add: string;
  see: string;
  bundle: string;
};

function Dot({ colors }: { colors?: [string, string] }) {
  if (!colors) return null;
  return (
    <span
      aria-hidden
      className="inline-block w-3.5 h-3.5 rounded-full ring-1 ring-white/40 shrink-0"
      style={{ background: `linear-gradient(135deg, ${colors[0]} 50%, ${colors[1]} 50%)` }}
    />
  );
}

/** One block for all Foil Buddy tools: model / colour / size pills, live photo + price, add to cart. */
export default function FoilBuddyPicker({ models, locale, L }: { models: PickerModel[]; locale: Locale; L: Labels }) {
  const [mi, setMi] = useState(0);
  const m = models[mi];
  const initSel = (mm: PickerModel) => Object.fromEntries(mm.options.map((o) => [o.name, o.choices[0]?.value ?? '']));
  const [sel, setSel] = useState<Record<string, string>>(() => initSel(models[0]));
  const [pending, setPending] = useState(false);

  const pickModel = (i: number) => {
    setMi(i);
    setSel(initSel(models[i]));
  };

  let image = m.image;
  for (const o of m.options) {
    const c = o.choices.find((c) => c.value === sel[o.name]);
    if (c?.image) {
      image = c.image;
      break;
    }
    if (c && o.choices.some((x) => x.image)) break; // choice without photo: keep the main one
  }

  const pill = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm leading-none transition ${
      active
        ? 'border-[#9ED63A] bg-[#9ED63A]/15 text-white font-semibold'
        : 'border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35'
    }`;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-4 sm:p-6 grid md:grid-cols-[minmax(0,300px)_1fr] gap-4 md:gap-8">
      <div className="flex gap-4 items-center md:block">
        <Link
          href={m.href}
          className="block shrink-0 w-28 h-28 sm:w-36 sm:h-36 md:w-full md:h-auto md:aspect-square rounded-2xl overflow-hidden bg-white"
        >
          {image && <img key={image} src={image} alt={m.label} className="w-full h-full object-cover" />}
        </Link>
        <div className="md:hidden min-w-0">
          <h2 className="text-xl font-bold text-white leading-tight">{L.title}</h2>
          <p className="text-sm text-white/60 mt-0.5">
            {L.from} <span className="font-semibold text-white">{L.fromPrice}</span>
          </p>
          <p className="text-2xl font-bold text-white mt-1">{m.price}</p>
        </div>
      </div>

      <div className="min-w-0 flex flex-col">
        <div className="hidden md:block">
          <h2 className="text-3xl font-bold text-white leading-tight">{L.title}</h2>
          <p className="text-white/65 mt-2 leading-relaxed">{L.pitch}</p>
        </div>

        <p className="text-[11px] uppercase tracking-widest text-white/50 md:mt-5 mb-2">{L.model}</p>
        <div className="flex flex-wrap gap-2">
          {models.map((mm, i) => (
            <button key={mm.id} type="button" onClick={() => pickModel(i)} className={pill(i === mi)} aria-pressed={i === mi}>
              <span>{mm.label}</span>
              <span className={i === mi ? 'text-[#9ED63A]' : 'text-white/50'}>{mm.price}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-white/50 mt-2">{m.sub}</p>

        {m.options.map((o) => (
          <div key={o.name} className="mt-3">
            <p className="text-[11px] uppercase tracking-widest text-white/50 mb-2">{o.label}</p>
            <div className="flex flex-wrap gap-2">
              {o.choices.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setSel((s) => ({ ...s, [o.name]: c.value }))}
                  className={pill(sel[o.name] === c.value)}
                  aria-pressed={sel[o.name] === c.value}
                >
                  <Dot colors={c.colors} />
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-4 md:mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="hidden md:block text-3xl font-bold text-white mr-2">{m.price}</p>
          <form
            action={async () => {
              setPending(true);
              await addToCart(m.id, 1, sel, locale);
            }}
            className="w-full sm:w-auto"
          >
            <button
              type="submit"
              disabled={pending}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#9ED63A] text-[#0B3C5D] font-bold px-7 py-3 hover:shadow-[0_0_24px_rgba(158,214,58,0.4)] transition disabled:opacity-60"
            >
              {L.add}
            </button>
          </form>
          <Link href={m.href} className="text-sm text-[#4DB8C7] underline-offset-4 hover:underline">
            {L.see}
          </Link>
        </div>
        <p className="text-xs text-[#9ED63A]/90 mt-3">{L.bundle}</p>
      </div>
    </div>
  );
}
