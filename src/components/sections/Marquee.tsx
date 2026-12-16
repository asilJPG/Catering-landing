'use client';

import ScrollVelocity from '@/components/reactbits/ScrollVelocity';
import { usePrefersReducedMotion } from '@/lib/hooks';

const ROW = 'Банкеты ✦ Фуршеты ✦ Кофе-брейки ✦ Меню ✦ Посуда ✦ Мебель ✦ Команда ✦';

export default function Marquee() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      aria-label="Что мы делаем"
      className="theme-dark relative z-10 -mt-12 overflow-hidden rounded-t-[2.5rem] border-t border-line bg-wine py-6 lg:rounded-t-[3.5rem]"
    >
      {reduced ? (
        <p className="px-5 text-center font-display text-lg uppercase tracking-[0.3em] text-gold">{ROW}</p>
      ) : (
        <div
          style={{
            WebkitMaskImage: 'linear-gradient(90deg, transparent 0, #000 9%, #000 91%, transparent 100%)',
            maskImage: 'linear-gradient(90deg, transparent 0, #000 9%, #000 91%, transparent 100%)',
          }}
        >
          <ScrollVelocity
            texts={[ROW]}
            velocity={45}
            color="#C9A46A"
            fontSize="clamp(1.05rem, 1.7vw, 1.5rem)"
            fontWeight={400}
            gap={36}
            className="font-display uppercase tracking-[0.3em]"
          />
        </div>
      )}
    </section>
  );
}
