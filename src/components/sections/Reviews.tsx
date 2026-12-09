'use client';

import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { SectionHead } from '@/components/ui/SectionHead';
import { REVIEWS, REVIEW_SECONDS } from '@/data/reviews';
import { usePrefersReducedMotion } from '@/lib/hooks';

export default function Reviews() {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const review = REVIEWS[index];

  const go = (i: number) => setIndex((i + REVIEWS.length) % REVIEWS.length);
  const paused = hover || userPaused;
  // При «reduced motion» ничего не листается само — только кнопки и точки.
  const auto = !reduced && REVIEWS.length > 1;

  return (
    <section
      id="reviews"
      className="bg-ink px-5 py-24 sm:px-10 lg:px-16 lg:py-36"
      aria-roledescription="карусель"
      aria-label="Отзывы клиентов"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
    >
      <div className="mx-auto max-w-[88rem]">
        <SectionHead eyebrow="Отзывы" title="Что говорят гости" />

        <div className="mx-auto mt-14 max-w-4xl">
          <motion.figure
            key={review.id}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-live={auto && !paused ? 'off' : 'polite'}
          >
            <span className="font-display text-7xl leading-none text-gold/60" aria-hidden="true">
              “
            </span>
            <blockquote className="-mt-4 font-display text-[clamp(1.6rem,3.6vw,2.8rem)] leading-[1.3]">
              {review.text}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4 text-sm uppercase tracking-[0.2em] text-ivory/60">
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
              {review.author} · <span className="text-gold">{review.event}</span>
            </figcaption>
          </motion.figure>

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
                  aria-label={`Отзыв ${i + 1} из ${REVIEWS.length}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className={`cursor-target h-2 rounded-full transition-all ${
                    i === index ? 'w-8 bg-gold' : 'w-2 bg-gold/30 hover:bg-gold/60'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              {auto ? (
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? 'Включить автопрокрутку' : 'Остановить автопрокрутку'}
                  className="cursor-target grid size-11 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
                >
                  {userPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Предыдущий отзыв"
                className="cursor-target grid size-11 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Следующий отзыв"
                className="cursor-target grid size-11 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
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
