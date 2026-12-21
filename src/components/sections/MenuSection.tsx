'use client';

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import AnimatedList, { type AnimatedListEntry } from '@/components/reactbits/AnimatedList';
import { getLenis } from '@/components/global/SmoothScroll';
import { SectionHead } from '@/components/ui/SectionHead';
import type { PriceSection } from '@/data/menu';
import { usePrefersReducedMotion } from '@/lib/hooks';

/** Заглушка для блюд, у которых в CRM ещё нет фото. */
const NO_PHOTO = '/assets/no-photo.svg';
const NO_PHOTO_TALL = '/assets/no-photo-tall.svg';

/** Отступ сверху под плавающую шапку сайта. */
const HEADER_OFFSET = 104;

/** Плавно докручивает страницу (через Lenis, чтобы не бороться с его прокруткой), пока блок с блюдами не встанет в экран под шапкой. */
function alignIntoView(el: HTMLElement) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(lenis.scroll + el.getBoundingClientRect().top - HEADER_OFFSET, { duration: 0.7, lock: true });
  } else {
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - HEADER_OFFSET, behavior: 'smooth' });
  }
}

export default function MenuSection({ sections: all }: { sections: PriceSection[] }) {
  const reduced = usePrefersReducedMotion();
  const baseId = useId();
  const [activeId, setActiveId] = useState(all[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const alignedRef = useRef(false);
  const PRICE_SECTIONS = all;

  // Колесо над панелью крутит саму панель; когда она дошла до края — отдаём колесо Lenis, он плавно едет дальше по странице.
  // (Раньше панель стояла под data-lenis-prevent: страница в конце прокручивалась нативно и Lenis потом дёргал её назад.)
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      // Блок наполовину за краем экрана: при первом колесе под курсором ставим его в экран целиком
      if (!alignedRef.current) {
        const r = el.getBoundingClientRect();
        if (r.top < HEADER_OFFSET - 8 || r.bottom > window.innerHeight) {
          alignedRef.current = true;
          alignIntoView(el);
        }
      }
      const max = el.scrollHeight - el.clientHeight;
      const canScroll = e.deltaY < 0 ? el.scrollTop > 0 : el.scrollTop < max - 1;
      if (max > 0 && canScroll) e.stopPropagation();
    };
    const onLeave = () => {
      alignedRef.current = false;
    };
    el.addEventListener('wheel', onWheel, { passive: true });
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);
  const active = PRICE_SECTIONS.find((s) => s.id === activeId) ?? PRICE_SECTIONS[0];

  // Прайс в две колонки, как в «Ритуалах и ценах» референса: первая половина слева, вторая справа.
  const imageById = useMemo(() => new Map(active.items.map((i) => [i.id, i.imageUrl || NO_PHOTO] as const)), [active]);
  // Напитки — в высоких стаканах и бокалах, поэтому показываем их вертикальными карточками 3:4
  const tall = /^напитки$/i.test(active.title.trim());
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
          ref={panelRef}
          tabIndex={-1}
          className="mt-8 grid max-h-[min(calc(100svh-8rem),56rem)] gap-x-6 gap-y-2 overflow-y-auto overscroll-none **:overscroll-none rounded-[2rem] border border-ink/15 bg-ink/[0.04] p-3 sm:p-4 lg:grid-cols-2 [scrollbar-color:rgba(107,23,48,0.45)_transparent] [scrollbar-width:thin]"
        >
          {tall ? (
            <ul className="col-span-full grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {active.items.map((item) => (
                <li
                  key={item.id}
                  tabIndex={0}
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-ink/15 outline-none focus-visible:border-burgundy/60"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl || NO_PHOTO_TALL}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover object-center transition-transform duration-700 group-hover:scale-105 group-focus-visible:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="font-display text-[1.15rem] font-medium leading-snug text-white sm:text-[1.3rem]">{item.name}</p>
                    {item.unit ? <p className="mt-1 text-[0.9rem] leading-snug text-white/85">{item.unit}</p> : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
          {(tall ? [] : columns).map((items, colIndex) => (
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
                    tabIndex={0}
                    className={`group relative flex min-h-[13.5rem] w-full min-w-0 flex-col justify-end overflow-hidden rounded-2xl border px-5 py-4 outline-none transition-[border-color,box-shadow] duration-500 sm:px-6 ${
                      isSelected
                        ? 'border-burgundy/40 bg-white shadow-[0_10px_40px_rgba(107,23,48,0.14)]'
                        : 'border-ink/15 bg-white/70 hover:border-burgundy/30 hover:bg-white hover:shadow-[0_10px_40px_rgba(107,23,48,0.12)]'
                    }`}
                  >
                    {/* Фото блюда на весь фон карточки: проявляется при наведении */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imageById.get(String(entry.id)) ?? NO_PHOTO}
                      alt=""
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105 group-focus-visible:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-black/55 transition-colors duration-500 group-hover:bg-black/45" />
                    <div className="relative min-w-0">
                      <p className="font-display text-[1.3rem] font-medium leading-snug text-white">
                        {entry.title}
                      </p>
                      {entry.description ? (
                        <p className="mt-1 text-[0.95rem] leading-relaxed text-white/90">
                          {entry.description}
                        </p>
                      ) : null}
                    </div>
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
