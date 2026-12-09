'use client';

import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { SectionHead } from '@/components/ui/SectionHead';
import { REVIEWS, REVIEW_SECONDS } from '@/data/reviews';
import { usePrefersReducedMotion } from '@/lib/hooks';

/** 3D-карусель: центральная карточка в фокусе, соседние уходят вглубь. Листается кнопками, точками и сама. */
export default function Reviews() {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const count = REVIEWS.length;

  const go = (i: number) => setIndex(((i % count) + count) % count);
  const paused = hover || userPaused;
  // При «reduced motion» ничего не листается само — только кнопки и точки.
  const auto = !reduced && count > 1;

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-ink px-5 py-24 sm:px-10 lg:px-14 lg:py-36"
      aria-roledescription="карусель"
      aria-label="Отзывы клиентов"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
    >
      <div className="mx-auto max-w-[96rem]">
        <SectionHead eyebrow="Отзывы" title="Что говорят *гости*" />

        <div className="relative mx-auto mt-14 h-[24rem] max-w-6xl [perspective:1400px] sm:h-[22rem]">
          {REVIEWS.map((r, i) => {
            const raw = (((i - index) % count) + count) % count;
            const offset = raw > count / 2 ? raw - count : raw; // …, -1, 0, 1, …
            const centre = offset === 0;
            const visible = Math.abs(offset) <= 1;
            return (
              <article
                key={r.id}
                aria-hidden={!centre}
                aria-label={`Отзыв ${i + 1} из ${count}`}
                onClick={() => !centre && go(i)}
                className={`absolute top-0 flex h-full flex-col justify-between rounded-[2rem] border bg-gradient-to-br from-wine-2 to-wine p-7 sm:p-9 ${
                  centre ? 'border-gold/40 shadow-[0_30px_80px_rgba(0,0,0,0.45)]' : 'cursor-pointer border-line'
                } ${reduced ? '' : 'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'}`}
                style={{
                  width: 'min(86vw, 34rem)',
                  left: 'calc(50% - min(43vw, 17rem))',
                  transform: `translateX(${offset * 62}%) translateZ(${centre ? 0 : -180}px) rotateY(${offset * -22}deg) scale(${centre ? 1 : 0.88})`,
                  opacity: visible ? (centre ? 1 : 0.5) : 0,
                  zIndex: 10 - Math.abs(offset),
                  pointerEvents: visible ? 'auto' : 'none',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-6xl leading-none text-gold/50" aria-hidden="true">
                    “
                  </span>
                  <span className="rounded-full border border-gold/30 px-3 py-1 text-[0.9rem] uppercase tracking-[0.24em] text-gold/80">
                    Демоотзыв
                  </span>
                </div>
                <blockquote className="font-display text-[1.35rem] leading-[1.35] text-ivory sm:text-[1.5rem]">
                  {r.text}
                </blockquote>
                <footer className="mt-6 flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/15 font-display text-lg text-gold" aria-hidden="true">
                    {r.author.charAt(0)}
                  </span>
                  <span className="text-[0.95rem] uppercase tracking-[0.18em] text-ivory/80">
                    {r.author}
                    <span className="mt-0.5 block text-[0.9rem] text-gold">{r.event}</span>
                  </span>
                </footer>
              </article>
            );
          })}
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="mt-12 h-px w-full overflow-hidden bg-gold/20" aria-hidden="true">
            <div
              key={index}
              className="h-full origin-left bg-gold"
              style={
                auto
                  ? {
                      animation: `ayyom-progress ${REVIEW_SECONDS}s linear forwards`,
                      animationPlayState: paused ? 'paused' : 'running',
                    }
                  : { transform: 'scaleX(1)' }
              }
              onAnimationEnd={() => go(index + 1)}
            />
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2" role="group" aria-label="Выбор отзыва">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  aria-label={`Отзыв ${i + 1} из ${count}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-gold' : 'w-2 bg-gold/30 hover:bg-gold/60'}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              {auto ? (
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? 'Включить автопрокрутку' : 'Остановить автопрокрутку'}
                  className="grid size-11 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
                >
                  {userPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Предыдущий отзыв"
                className="grid size-11 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Следующий отзыв"
                className="grid size-11 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
