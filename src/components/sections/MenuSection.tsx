'use client';

import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import AnimatedList, { type AnimatedListEntry } from '@/components/reactbits/AnimatedList';
import { SectionHead } from '@/components/ui/SectionHead';
import { PRICE_SECTIONS } from '@/data/menu';
import { formatPrice } from '@/lib/format';
import { usePrefersReducedMotion } from '@/lib/hooks';

export default function MenuSection() {
  const reduced = usePrefersReducedMotion();
  const baseId = useId();
  const [activeId, setActiveId] = useState(PRICE_SECTIONS[0].id);
  const active = PRICE_SECTIONS.find((s) => s.id === activeId) ?? PRICE_SECTIONS[0];

  const entries = useMemo<AnimatedListEntry[]>(
    () =>
      active.items.map((item) => ({
        id: item.id,
        title: item.name,
        description: [item.note, item.unit].filter(Boolean).join(' · '),
        meta: formatPrice(item.price),
      })),
    [active]
  );

  // Стрелки влево/вправо переключают вкладки, как в обычном tablist.
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const next = (index + delta + PRICE_SECTIONS.length) % PRICE_SECTIONS.length;
    setActiveId(PRICE_SECTIONS[next].id);
    document.getElementById(`${baseId}-tab-${PRICE_SECTIONS[next].id}`)?.focus();
  };

  return (
    <section id="menu" className="bg-ink px-5 py-24 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[88rem]">
        <SectionHead
          eyebrow="Меню и цены"
          title="Что будет на столе"
          text="Блюда, напитки, посуда, мебель и персонал с ценами. Цена — среднее по нашим прайсам; итог зависит от меню, площадки и числа гостей."
        />

        <div
          role="tablist"
          aria-label="Разделы меню"
          className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:px-0 [scrollbar-width:none]"
        >
          {PRICE_SECTIONS.map((s, i) => {
            const selected = s.id === activeId;
            return (
              <button
                key={s.id}
                id={`${baseId}-tab-${s.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(s.id)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`cursor-target shrink-0 rounded-full border px-5 py-2.5 text-[0.78rem] uppercase tracking-[0.16em] transition-colors ${
                  selected
                    ? 'border-gold bg-gold text-ink'
                    : 'border-line text-ivory/70 hover:border-gold/60 hover:text-gold'
                } ${s.group === 'service' && i === PRICE_SECTIONS.findIndex((x) => x.group === 'service') ? 'ml-4' : ''}`}
              >
                {s.title}
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="mt-8 max-w-4xl"
        >
          <AnimatedList
            key={active.id}
            items={entries}
            theme="dark"
            accentColor="#C9A46A"
            frame={false}
            maxHeight={4000}
            width="100%"
            gap={10}
            radius={18}
            animation={reduced ? 'none' : 'slide'}
            stagger={0.04}
            showGradients
            fadeSize={36}
            displayScrollbar={false}
            selectOnHover
            itemClassName="p-0! bg-transparent! shadow-none!"
            renderItem={(item, _index, isSelected) => {
              const entry = item as AnimatedListEntry;
              return (
                <div
                  className={`cursor-target group flex w-full min-w-0 items-baseline justify-between gap-6 rounded-2xl border px-5 py-4 transition-all duration-300 hover:translate-x-1.5 sm:px-7 sm:py-5 ${
                    isSelected
                      ? 'border-gold/60 bg-wine-2 shadow-[0_0_44px_rgba(201,164,106,0.16)]'
                      : 'border-line bg-wine/70 hover:border-gold/50 hover:bg-wine-2 hover:shadow-[0_0_40px_rgba(201,164,106,0.14)]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-display text-xl leading-snug text-ivory sm:text-2xl">{entry.title}</p>
                    {entry.description ? (
                      <p className="mt-1 text-sm leading-relaxed text-ivory/55">{entry.description}</p>
                    ) : null}
                  </div>
                  <p className="shrink-0 text-right font-display text-lg text-gold sm:text-xl">{entry.meta}</p>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}
