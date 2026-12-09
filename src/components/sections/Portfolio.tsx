'use client';

import { useMemo, useState } from 'react';
import Masonry, { type MasonryItem } from '@/components/reactbits/Masonry';
import { SectionHead } from '@/components/ui/SectionHead';
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from '@/data/portfolio';
import { usePrefersReducedMotion } from '@/lib/hooks';

const ALL = 'Все';

export default function Portfolio() {
  const reduced = usePrefersReducedMotion();
  const [filter, setFilter] = useState<string>(ALL);

  const items = useMemo<MasonryItem[]>(
    () =>
      PORTFOLIO.filter((p) => filter === ALL || p.category === filter).map((p) => ({
        id: p.id,
        img: p.img,
        width: p.width,
        height: p.height,
        title: p.title,
        description: p.description,
        alt: `${p.title} — место для фото`,
      })),
    [filter]
  );

  return (
    <section id="portfolio" className="bg-wine px-5 py-24 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[88rem]">
        <SectionHead
          eyebrow="Портфолио"
          title="События, которые мы накрывали"
          text="Здесь появятся ваши проекты. Пока — места под фото: замените картинки и подписи в src/data/portfolio.ts."
        />

        <div role="group" aria-label="Фильтр по типу события" className="mt-10 flex flex-wrap gap-2">
          {[ALL, ...PORTFOLIO_CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`cursor-target rounded-full border px-5 py-2.5 text-[0.78rem] uppercase tracking-[0.16em] transition-colors ${
                filter === c
                  ? 'border-gold bg-gold text-ink'
                  : 'border-line text-ivory/70 hover:border-gold/60 hover:text-gold'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10">
          <Masonry
            key={filter}
            items={items}
            columns="auto"
            columnWidth={300}
            gap={16}
            radius={22}
            animateFrom={reduced ? 'none' : 'bottom'}
            stagger={0.06}
            revealOnScroll={!reduced}
            hoverEffect={reduced ? 'none' : 'zoom'}
            captions="hover"
            parallax={0}
          />
        </div>
      </div>
    </section>
  );
}
