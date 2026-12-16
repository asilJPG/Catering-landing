'use client';

import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import AnimatedList, { type AnimatedListEntry } from '@/components/reactbits/AnimatedList';
import { SectionHead } from '@/components/ui/SectionHead';
import type { PriceSection } from '@/data/menu';
import { usePrefersReducedMotion } from '@/lib/hooks';

/** Заглушка для блюд, у которых в CRM ещё нет фото. */
const NO_PHOTO = '/assets/no-photo.svg';

export default function MenuSection({ sections: all }: { sections: PriceSection[] }) {
  const reduced = usePrefersReducedMotion();
  const baseId = useId();
  const [activeId, setActiveId] = useState(all[0].id);
  // Фото блюда, которое показываем рядом с курсором (поверх всей страницы)
  const [peek, setPeek] = useState<{ src: string; x: number; y: number } | null>(null);
  const PRICE_SECTIONS = all;
  const active = PRICE_SECTIONS.find((s) => s.id === activeId) ?? PRICE_SECTIONS[0];

  // Прайс в две колонки, как в «Ритуалах и ценах» референса: первая половина слева, вторая справа.
  const imageById = useMemo(() => new Map(active.items.map((i) => [i.id, i.imageUrl || NO_PHOTO] as const)), [active]);
  const columns = useMemo<AnimatedListEntry[][]>(() => {
    const entries: AnimatedListEntry[] = active.items.map((item) => ({
      id: item.id,
      title: item.name,
      description: [item.note, item.unit].filter(Boolean).join(' · '),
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
          eyebrow="Меню"
          title="Что будет *на столе*"
          text="Блюда и напитки, посуда, мебель и команда — всё в одном месте."
        />

        <div
          role="tablist"
          aria-label="Разделы меню"
          className="-mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:px-0 [scrollbar-width:none]"
        >
          {PRICE_SECTIONS.map((s, i) => {
            const selected = s.id === active.id;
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
                className={`shrink-0 rounded-full border px-5 py-2.5 text-[0.95rem] uppercase tracking-[0.16em] transition-colors ${
                  selected
                    ? 'border-ink bg-ink text-ivory'
                    : 'border-ink/20 text-ink/80 hover:border-burgundy hover:text-burgundy'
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
              accentColor="transparent"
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
                    onMouseEnter={(e) => {
                      const src = imageById.get(String(entry.id));
                      if (src) setPeek({ src, x: e.clientX, y: e.clientY });
                    }}
                    onMouseMove={(e) => setPeek((p) => (p ? { ...p, x: e.clientX, y: e.clientY } : p))}
                    onMouseLeave={() => setPeek(null)}
                    className={`group flex w-full min-w-0 items-baseline gap-6 rounded-2xl border px-5 py-4 transition-all duration-300 sm:px-6 ${
                      isSelected
                        ? 'border-burgundy/40 bg-white shadow-[0_10px_40px_rgba(107,23,48,0.14)]'
                        : 'border-ink/15 bg-white/70 hover:border-burgundy/30 hover:bg-white hover:shadow-[0_10px_40px_rgba(107,23,48,0.12)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-display text-[1.3rem] font-medium leading-snug text-ink">{entry.title}</p>
                      {entry.description ? (
                        <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/82">{entry.description}</p>
                      ) : null}
                    </div>
                  </div>
                );
              }}
            />
          ))}
        </div>
      </div>
      <PeekPhoto peek={peek} />
    </section>
  );
}

/** Фото блюда рядом с курсором: плавно появляется поверх всего, пока наведён мышью пункт меню. */
function PeekPhoto({ peek }: { peek: { src: string; x: number; y: number } | null }) {
  const [last, setLast] = useState(peek);
  if (peek && peek !== last) setLast(peek);
  if (typeof document === 'undefined' || !last) return null;
  const W = 300;
  const H = 210;
  const left = Math.min(last.x + 28, window.innerWidth - W - 16);
  const top = Math.max(16, Math.min(last.y - H / 2, window.innerHeight - H - 16));
  return createPortal(
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] overflow-hidden rounded-[1.4rem] border border-white/40 shadow-[0_24px_70px_rgba(0,0,0,0.35)]"
      style={{
        width: W,
        height: H,
        transform: `translate(${left}px, ${top}px) scale(${peek ? 1 : 0.92})`,
        opacity: peek ? 1 : 0,
        transition: 'opacity 0.28s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={last.src} alt="" className="size-full object-cover" />
    </div>,
    document.body
  );
}
