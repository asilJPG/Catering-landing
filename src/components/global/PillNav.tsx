'use client';

import { useEffect, useState } from 'react';
import { LogoSymbol, LogoWord } from '@/components/brand/Logo';
import { NAV } from '@/data/site';
import { useBooking } from './BookingProvider';

const PILL = NAV.filter((n) => n.pill);

/** Плавающая навигация для широких экранов (на телефоне вместо неё — полноэкранное меню). */
export default function PillNav() {
  const { open } = useBooking();
  const [active, setActive] = useState('');

  // Подсвечиваем раздел, который сейчас в середине экрана.
  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector<HTMLElement>(n.link)).filter(
      (el): el is HTMLElement => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div className="theme-dark pointer-events-none fixed inset-x-0 top-0 z-50 hidden items-start justify-between px-8 pt-5 lg:flex">
      <a
        href="#top"
        aria-label="AYYOM — наверх"
        className="pointer-events-auto flex items-center gap-3 rounded-full border border-line bg-ink/85 py-2.5 pl-4 pr-5 text-gold backdrop-blur-xl"
      >
        <LogoSymbol className="size-6" />
        <LogoWord className="text-base" />
      </a>

      <nav
        aria-label="Основная навигация"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-line bg-ink/85 p-1.5 backdrop-blur-xl"
      >
        {PILL.map((n) => {
          const on = active === n.link;
          return (
            <a
              key={n.link}
              href={n.link}
              aria-current={on ? 'true' : undefined}
              className={`rounded-full px-4 py-2 text-[0.72rem] uppercase tracking-[0.18em] transition-colors ${
                on ? 'bg-gold text-ink' : 'text-ivory/75 hover:text-gold'
              }`}
            >
              {n.label}
            </a>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={() => open()}
        className="pointer-events-auto rounded-full bg-gold px-6 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-soft"
      >
        Рассчитать
      </button>
    </div>
  );
}
