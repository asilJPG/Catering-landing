'use client';

import { Logo } from '@/components/brand/Logo';
import HeroSparks from '@/components/sections/HeroSparks';
import Aurora from '@/components/reactbits/Aurora';
import SplitText from '@/components/reactbits/SplitText';
import { useBooking } from '@/components/global/BookingProvider';
import { useSiteReady } from '@/components/global/LoaderProvider';
import { Button, LinkButton } from '@/components/ui/Button';
import { SITE } from '@/data/site';
import { usePrefersReducedMotion } from '@/lib/hooks';

const FACTS = [
  ['Банкет · Фуршет · Кофе-брейк', 'Три формата под любое событие'],
  ['Посуда, мебель, команда', 'Одним заказом и одной сметой'],
  ['Меню — на сайте', 'Блюда под ваш формат, без «уточняйте у менеджера»'],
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
      className="theme-dark relative isolate flex min-h-[100svh] flex-col items-center justify-between overflow-hidden px-5 pb-10 pt-24 text-center sm:px-10 lg:px-14 lg:pt-28"
    >
      {/* Фон: свой снимок (SITE.heroImage) или северное сияние в бордовом и золотом */}
      <div className="absolute inset-0 -z-10 bg-ink" aria-hidden="true">
        {SITE.heroImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={SITE.heroImage} alt="" className="absolute inset-0 size-full object-cover" />
        ) : null}
        <Aurora
          colorStops={['#5B0F23', '#C9A46A', '#2A0D17']}
          amplitude={1.1}
          blend={0.75}
          speed={0.5}
          height={0.8}
          glow={0.9}
          brightness={SITE.heroImage ? 0.6 : 0.95}
          mouseInteraction={false}
          intro={!reduced}
          paused={reduced}
          opacity={SITE.heroImage ? 0.55 : 1}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/10 to-ink" />
      </div>
      <HeroSparks />

      <div className="flex w-full flex-1 flex-col items-center justify-center gap-8">
        {/* Здесь стоит большой логотип: он нарисован на фиксированном слое (BrandMark) и при прокрутке переезжает в шапку. */}
        <div
          id="hero-logo-anchor"
          aria-hidden="true"
          className="aspect-[1132/332] w-[min(86vw,44rem)]"
        >
          {/* При «меньше движения» большой логотип просто стоит здесь. */}
          <Logo className="w-full motion-safe:hidden" />
        </div>

        <h1 aria-label={`${LINE_1} ${LINE_2}`} className="flex flex-wrap justify-center gap-x-[0.28em]">
          {play ? (
            <>
              <SplitText text={LINE_1} tag="span" className={`${BIG} text-ivory`} splitType="words" effect="rise" mask trigger="load" delay={140} duration={1.2} />
              <SplitText text={LINE_2} tag="span" className={`${BIG} italic text-gold`} splitType="words" effect="rise" mask trigger="load" delay={140} duration={1.3} />
            </>
          ) : (
            <>
              <span className={`${BIG} text-ivory ${ready || reduced ? '' : 'opacity-0'}`}>{LINE_1}</span>
              <span className={`${BIG} italic text-gold ${ready || reduced ? '' : 'opacity-0'}`}>{LINE_2}</span>
            </>
          )}
        </h1>

        <div className="flex flex-wrap justify-center gap-4">
          <Button onClick={() => open()}>Рассчитать событие</Button>
          <LinkButton href="#menu" variant="ghost">
            Смотреть меню
          </LinkButton>
        </div>
      </div>

      <ul className="mt-10 grid w-full max-w-5xl gap-6 border-t border-line pt-8 sm:grid-cols-3">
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
