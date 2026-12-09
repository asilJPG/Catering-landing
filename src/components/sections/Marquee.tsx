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
      className="overflow-hidden border-y border-line bg-wine py-10"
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
