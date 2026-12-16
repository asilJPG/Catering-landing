'use client';

import { Logo } from '@/components/brand/Logo';
import HeroSparks from '@/components/sections/HeroSparks';
import SplitText from '@/components/reactbits/SplitText';
import { useBooking } from '@/components/global/BookingProvider';
import { useSiteReady } from '@/components/global/LoaderProvider';
import { Button, LinkButton } from '@/components/ui/Button';
import { SITE } from '@/data/site';
import { usePrefersReducedMotion } from '@/lib/hooks';

const FACTS = [
  ['Банкет · Фуршет · Кофе-брейк', 'Три формата под любое событие'],
  ['Посуда, мебель, команда', 'Одним заказом и одной сметой'],
  ['Меню — на сайте', 'Блюда и напитки — смотрите заранее'],
] as const;

// Заголовок собран из двух строк, чтобы вторую можно было выделить курсивом и золотом.
const LINE_1 = 'Каждый день —';
const LINE_2 = 'праздник';

const BIG = 'inline-block font-display text-[clamp(2.2rem,5.6vw,5.8rem)] leading-[1] tracking-[-0.02em]';

export default function Hero() {
  const ready = useSiteReady();
  const reduced = usePrefersReducedMotion();
  const { open } = useBooking();
  const play = ready && !reduced;

  return (
    <section
      id="top"
      className="theme-dark relative isolate flex min-h-[calc(100svh-2.5rem)] flex-col items-center justify-between overflow-hidden px-5 pb-24 pt-24 text-center sm:px-10 lg:px-14 lg:pt-28"
    >
      {/* Фон: свой снимок (SITE.heroImage) или бордо с тёплым золотым свечением по бокам и тёмной серединой */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(46% 62% at 50% 44%, rgba(14,3,7,0.95) 0%, rgba(14,3,7,0.6) 55%, rgba(14,3,7,0) 100%), radial-gradient(44% 75% at 0% 38%, #b9824a 0%, rgba(185,130,74,0) 100%), radial-gradient(44% 75% at 100% 38%, #b9824a 0%, rgba(185,130,74,0) 100%), linear-gradient(180deg, #4a1424 0%, #2a0a14 62%, #14050a 100%)',
        }}
        aria-hidden="true"
      >
        {SITE.heroImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={SITE.heroImage} alt="" className="absolute inset-0 size-full object-cover opacity-60" />
        ) : null}
      </div>
      <HeroSparks />

      <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 lg:gap-7">
        {/* Здесь стоит большой логотип: он нарисован на фиксированном слое (BrandMark) и при прокрутке переезжает в шапку. */}
        <div
          id="hero-logo-anchor"
          aria-hidden="true"
          className="aspect-[1132/332] w-[min(78vw,34rem,40svh*3.41)]"
        >
          {/* При «меньше движения» большой логотип просто стоит здесь. */}
          {reduced ? <Logo className="w-full" /> : null}
        </div>

        <h1 aria-label={`${LINE_1} ${LINE_2}`} className="hero-fade flex flex-wrap justify-center gap-x-[0.28em]">
          {play ? (
            <>
              <SplitText text={LINE_1} tag="span" className={`${BIG} text-ivory`} splitType="words" effect="rise" mask trigger="load" delay={140} duration={1.2} />
              <SplitText text={LINE_2} tag="span" className={`${BIG} italic text-gold-soft`} splitType="words" effect="rise" mask trigger="load" delay={140} duration={1.3} />
            </>
          ) : (
            <>
              <span className={`${BIG} text-ivory ${ready || reduced ? '' : 'opacity-0'}`}>{LINE_1}</span>
              <span className={`${BIG} italic text-gold ${ready || reduced ? '' : 'opacity-0'}`}>{LINE_2}</span>
            </>
          )}
        </h1>

        <div className="hero-fade flex flex-wrap justify-center gap-4">
          <Button onClick={() => open()}>Рассчитать событие</Button>
          <LinkButton href="#menu" variant="ghost">
            Смотреть меню
          </LinkButton>
        </div>
      </div>

      <ul className="hero-fade mt-6 grid w-full max-w-5xl gap-4 border-t border-line pt-6 sm:grid-cols-3">
        {FACTS.map(([title, text]) => (
          <li key={title}>
            <p className="font-display text-lg text-gold">{title}</p>
            <p className="mt-0.5 text-[1.05rem] leading-relaxed text-ivory/80">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
