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

  // Прайс в две колонки, как в «Ритуалах и ценах» референса: первая половина слева, вторая справа.
  const columns = useMemo<AnimatedListEntry[][]>(() => {
    const entries: AnimatedListEntry[] = active.items.map((item) => ({
      id: item.id,
      title: item.name,
      description: [item.note, item.unit].filter(Boolean).join(' · '),
      meta: formatPrice(item.price),
    }));
    const half = Math.ceil(entries.length / 2);
    return [entries.slice(0, half), entries.slice(half)].filter((c) => c.length > 0);
  }, [active]);

  // Стрелки влево/вправо переключают вкладки, как в обычном tablist.
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const next = (index + delta + PRICE_SECTIONS.length) % PRICE_SECTIONS.length;
    setActiveId(PRICE_SECTIONS[next].id);
    document.getElementById(`${baseId}-tab-${PRICE_SECTIONS[next].id}`)?.focus();
  };

  const firstService = PRICE_SECTIONS.findIndex((x) => x.group === 'service');

  return (
    <section
      id="menu"
      className="theme-dark relative z-10 -mt-10 rounded-t-[2.5rem] bg-ivory px-5 pb-24 pt-24 text-ink sm:px-10 lg:-mt-14 lg:rounded-t-[3.5rem] lg:px-14 lg:pb-36 lg:pt-32"
    >
      <div className="mx-auto max-w-[96rem]">
        <SectionHead
          tone="light"
          eyebrow="Меню и цены"
          title="Что будет *на столе*"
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
                className={`shrink-0 rounded-full border px-5 py-2.5 text-[0.78rem] uppercase tracking-[0.16em] transition-colors ${
                  selected
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-ink/20 text-ink/70 hover:border-burgundy hover:text-burgundy'
                } ${i === firstService ? 'sm:ml-4' : ''}`}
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
          className="mt-8 grid gap-x-10 lg:grid-cols-2"
        >
          {columns.map((items, colIndex) => (
            <AnimatedList
              key={`${active.id}-${colIndex}`}
              items={items}
              theme="light"
              accentColor="#6B1730"
              frame={false}
              maxHeight={4000}
              width="100%"
              gap={8}
              radius={18}
              animation={reduced ? 'none' : 'slide'}
              stagger={0.04}
              showGradients={false}
              displayScrollbar={false}
              selectOnHover
              itemClassName="p-0! bg-transparent! shadow-none!"
              renderItem={(item, _index, isSelected) => {
                const entry = item as AnimatedListEntry;
                return (
                  <div
                    className={`group flex w-full min-w-0 items-baseline justify-between gap-6 rounded-2xl border px-5 py-4 transition-all duration-300 hover:translate-x-1.5 sm:px-6 ${
                      isSelected
                        ? 'border-burgundy/40 bg-white shadow-[0_10px_40px_rgba(107,23,48,0.14)]'
                        : 'border-ink/10 bg-white/55 hover:border-burgundy/30 hover:bg-white hover:shadow-[0_10px_40px_rgba(107,23,48,0.12)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xl leading-snug text-ink">{entry.title}</p>
                      {entry.description ? (
                        <p className="mt-1 text-sm leading-relaxed text-ink/55">{entry.description}</p>
                      ) : null}
                    </div>
                    <p className="shrink-0 text-right font-display text-lg text-burgundy">{entry.meta}</p>
                  </div>
                );
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
