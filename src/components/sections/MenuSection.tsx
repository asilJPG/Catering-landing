'use client';

import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import AnimatedList, { type AnimatedListEntry } from '@/components/reactbits/AnimatedList';
import { useBooking } from '@/components/global/BookingProvider';
import { useMenuFormat } from '@/components/global/MenuFormatProvider';
import { SectionHead } from '@/components/ui/SectionHead';
import { EVENT_MENUS, SERVICE_SECTIONS, type EventFormatId } from '@/data/eventMenus';
import type { PriceItem } from '@/data/menu';
import { formatPrice } from '@/lib/format';
import { usePrefersReducedMotion } from '@/lib/hooks';

type Tab = { id: string; title: string; items: PriceItem[]; number?: string; service?: boolean };

export default function MenuSection() {
  const reduced = usePrefersReducedMotion();
  const baseId = useId();
  const { open } = useBooking();
  const { format, setFormat } = useMenuFormat();
  const menu = EVENT_MENUS.find((m) => m.id === format) ?? EVENT_MENUS[0];

  // Сначала блюда формата в порядке подачи (с номерами), потом посуда, мебель и персонал.
  const tabs = useMemo<Tab[]>(
    () => [
      ...menu.courses.map((c, i) => ({ ...c, number: String(i + 1).padStart(2, '0') })),
      ...SERVICE_SECTIONS.map((s) => ({ id: s.id, title: s.title, items: s.items, service: true })),
    ],
    [menu],
  );

  // Вкладка помнится только внутри формата: сменили формат — открываем первую подачу.
  const [picked, setPicked] = useState<{ format: EventFormatId; id: string } | null>(null);
  const activeId = picked?.format === format ? picked.id : tabs[0].id;
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];
  const setActiveId = (id: string) => setPicked({ format, id });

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
    const next = (index + delta + tabs.length) % tabs.length;
    setActiveId(tabs[next].id);
    document.getElementById(`${baseId}-tab-${tabs[next].id}`)?.focus();
  };

  const firstService = tabs.findIndex((t) => t.service);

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
          text="Выберите формат: блюда идут в том порядке, в каком их подают гостям. Точную смету подготовим по заявке."
        />

        <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div role="radiogroup" aria-label="Формат мероприятия" className="inline-flex flex-wrap gap-1.5 rounded-[1.8rem] border border-ink/15 bg-white/70 p-1.5">
              {EVENT_MENUS.map((m) => {
                const on = m.id === format;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setFormat(m.id)}
                    className={`rounded-full px-4 py-2.5 font-display text-[1.05rem] transition-colors sm:px-7 sm:text-[1.15rem] ${
                      on ? 'bg-burgundy text-ivory' : 'text-ink/80 hover:text-burgundy'
                    }`}
                  >
                    {m.title}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-ink/82">{menu.lead}</p>
          </div>
          <button
            type="button"
            onClick={() => open({ occasion: menu.occasion })}
            className="self-start rounded-full bg-ink px-7 py-3.5 text-[0.95rem] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-burgundy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy lg:self-auto"
          >
            Заявка: {menu.title.toLowerCase()}
          </button>
        </div>

        <div
          key={format}
          role="tablist"
          aria-label={`Меню: ${menu.title}, по порядку подачи`}
          className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:flex-wrap sm:px-0 [scrollbar-width:none]"
        >
          {tabs.map((s, i) => {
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
                {s.number ? <span className={`mr-2 tabular-nums ${selected ? 'text-gold' : 'text-burgundy/70'}`}>{s.number}</span> : null}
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
              key={`${format}-${active.id}-${colIndex}`}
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
                    className={`group flex w-full min-w-0 items-baseline justify-between gap-6 rounded-2xl border px-5 py-4 transition-all duration-300 sm:px-6 ${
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
                    <p className="shrink-0 whitespace-nowrap text-right font-sans text-[1.15rem] font-semibold tabular-nums text-burgundy">{entry.meta}</p>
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
