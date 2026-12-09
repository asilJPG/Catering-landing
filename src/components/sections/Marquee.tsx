'use client';

import ScrollVelocity from '@/components/reactbits/ScrollVelocity';
import { usePrefersReducedMotion } from '@/lib/hooks';

const ROWS = [
  'Банкеты ✦ Фуршеты ✦ Кофе-брейки ✦',
  'Меню ✦ Посуда ✦ Мебель ✦ Команда ✦',
];

export default function Marquee() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      aria-label="Что мы делаем"
      className="theme-dark relative z-10 -mt-12 overflow-hidden rounded-t-[2.5rem] border-t border-line bg-wine py-12 lg:rounded-t-[3.5rem]"
    >
      {reduced ? (
        <div className="flex flex-col gap-2 px-5 font-display text-[clamp(1.8rem,5vw,3.6rem)] text-gold">
          {ROWS.map((row) => (
            <p key={row}>{row}</p>
          ))}
        </div>
      ) : (
        <ScrollVelocity
          texts={ROWS}
          velocity={55}
          outlineAlternate
          color="#C9A46A"
          fontSize="clamp(2.6rem, 7vw, 5.6rem)"
          fontWeight={500}
          gap={48}
          className="font-display"
        />
      )}
    </section>
  );
}
