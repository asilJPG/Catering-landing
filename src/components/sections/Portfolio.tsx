'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SectionHead } from '@/components/ui/SectionHead';
import type { PortfolioProject } from '@/data/portfolio';

const ALL = 'Все';

export default function Portfolio({ items: all, categories }: { items: PortfolioProject[]; categories: string[] }) {
  const [filter, setFilter] = useState<string>(ALL);
  const items = useMemo(() => all.filter((p) => filter === ALL || p.category === filter), [all, filter]);

  if (all.length === 0) return null;

  return (
    <section id="portfolio" className="bg-wine px-5 py-24 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[88rem]">
        <SectionHead
          eyebrow="Портфолио"
          title="События, которые мы накрывали"
        />

        <div role="group" aria-label="Фильтр по типу события" className="mt-10 flex flex-wrap gap-2">
          {[ALL, ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-5 py-2.5 text-[0.95rem] uppercase tracking-[0.16em] transition-colors ${
                filter === c
                  ? 'border-gold bg-gold text-ink'
                  : 'border-line text-ivory/82 hover:border-gold/60 hover:text-gold'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {items.length === 0 && (
          <p className="mt-10 text-[1.05rem] text-ivory/70">Фото этой категории скоро появятся.</p>
        )}

        <RiseCarousel key={filter} items={items} />
      </div>
    </section>
  );
}

/** Сколько колонок помещается: 2 на телефоне, 3 на планшете, 4 на широком экране. */
function useColumns() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const pick = () => setN(window.innerWidth >= 1100 ? 4 : window.innerWidth >= 700 ? 3 : 2);
    pick();
    window.addEventListener('resize', pick);
    return () => window.removeEventListener('resize', pick);
  }, []);
  return n;
}

/** Вертикальная карусель: колонки с фото и видео бесконечно уходят вверх, при наведении колонка замирает. */
function RiseCarousel({ items }: { items: PortfolioProject[] }) {
  const cols = useColumns();

  const columns = useMemo(() => {
    const list: PortfolioProject[][] = Array.from({ length: Math.min(cols, Math.max(items.length, 1)) }, () => []);
    items.forEach((p, i) => list[i % list.length].push(p));
    return list;
  }, [items, cols]);

  if (items.length === 0) return null;

  return (
    <div
      className="mt-10 grid h-[min(85svh,52rem)] gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_9%,#000_91%,transparent)]"
      style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
    >
      {columns.map((col, ci) => {
        // Короткую колонку повторяем, чтобы лента не обрывалась
        const base = col.length < 3 ? [...col, ...col, ...col] : col;
        const loop = [...base, ...base];
        return (
          <div key={ci} className="min-w-0 overflow-hidden">
            <div
              className="flex flex-col gap-4 will-change-transform hover:[animation-play-state:paused]"
              style={{
                animationName: 'ayyom-rise',
                animationDuration: `${base.length * 11}s`,
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite',
                animationDelay: `-${ci * 9}s`,
              }}
            >
              {loop.map((p, i) => (
                <figure
                  key={`${p.id}-${i}`}
                  aria-hidden={i >= base.length}
                  className="group relative shrink-0 overflow-hidden rounded-[22px]"
                  style={{ aspectRatio: `${p.width} / ${p.height}` }}
                >
                  {p.video ? (
                    <LazyVideo src={p.video} label={p.description} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.img}
                      alt={i < base.length ? p.title || p.category : ''}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {p.title ? <p className="font-display text-[1.1rem] leading-snug text-white">{p.title}</p> : null}
                    {p.category ? <p className="text-[0.85rem] text-white/80">{p.category}</p> : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Видео не качается, пока не подъедет к экрану; вне экрана стоит на паузе. */
function LazyVideo({ src, label }: { src: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          void v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      muted
      loop
      autoPlay
      playsInline
      preload="none"
      aria-label={label}
      className="absolute inset-0 size-full object-cover"
    />
  );
}
