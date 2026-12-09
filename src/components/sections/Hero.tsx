'use client';

import Aurora from '@/components/reactbits/Aurora';
import SplitText from '@/components/reactbits/SplitText';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { useBooking } from '@/components/global/BookingProvider';
import { useSiteReady } from '@/components/global/LoaderProvider';
import { Button, LinkButton } from '@/components/ui/Button';
import { SITE } from '@/data/site';
import { usePrefersReducedMotion } from '@/lib/hooks';

const FACTS = [
  ['Банкет · Фуршет · Кофе-брейк', 'Три формата под любое событие'],
  ['Посуда, мебель, команда', 'Одним заказом и одной сметой'],
  ['Меню и цены — на сайте', 'Видно сразу, без «уточняйте у менеджера»'],
] as const;

// Заголовок собран из двух строк, чтобы вторую можно было выделить курсивом и золотом.
const LINE_1 = 'Каждый день —';
const LINE_2 = 'праздник';

const BIG =
  'block font-display text-[clamp(3rem,11.2vw,12rem)] leading-[0.9] tracking-[-0.03em] [text-wrap:balance]';

export default function Hero() {
  const ready = useSiteReady();
  const reduced = usePrefersReducedMotion();
  const { open } = useBooking();
  const play = ready && !reduced;

  return (
    <section
      id="top"
      className="theme-dark relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-28 pt-28 sm:px-10 lg:px-14 lg:pb-32"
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

      <div className="mx-auto w-full max-w-[96rem]">
        <p className="mb-6 flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.36em] text-gold">
          <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
          Кейтеринг · {SITE.region}
        </p>

        <h1 aria-label={`${LINE_1} ${LINE_2}`}>
          {play ? (
            <>
              <SplitText text={LINE_1} tag="span" className={`${BIG} text-ivory`} splitType="words" effect="rise" mask trigger="load" delay={140} duration={1.2} />
              <SplitText text={LINE_2} tag="span" className={`${BIG} italic text-gold`} splitType="words" effect="rise" mask trigger="load" delay={140} duration={1.3} />
            </>
          ) : (
            <span className={ready || reduced ? '' : 'opacity-0'}>
              <span className={`${BIG} text-ivory`}>{LINE_1}</span>
              <span className={`${BIG} italic text-gold`}>{LINE_2}</span>
            </span>
          )}
        </h1>

        <div className="mt-12 grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <div>
            <p className="max-w-md text-[1.05rem] leading-relaxed text-ivory/75">
              Банкеты, фуршеты и кофе-брейки: меню, посуда, мебель и команда — одним заказом. Выберите формат и
              сразу увидите, сколько это стоит.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button onClick={() => open()}>Рассчитать событие</Button>
              <LinkButton href="#menu" variant="ghost">
                Смотреть меню
              </LinkButton>
            </div>
          </div>

          <SpotlightCard
            className="rounded-3xl p-6 backdrop-blur-md"
            spotlightColor="rgba(201, 164, 106, 0.28)"
            theme="dark"
          >
            <ul className="flex flex-col gap-5">
              {FACTS.map(([title, text]) => (
                <li key={title}>
                  <p className="font-display text-lg text-gold">{title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ivory/60">{text}</p>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>
      </div>

      <a
        href="#formats"
        aria-label="Листайте вниз"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.68rem] uppercase tracking-[0.34em] text-ivory/55 transition-colors hover:text-gold lg:flex"
      >
        Листайте
        <span className="h-10 w-px bg-gradient-to-b from-gold to-transparent" aria-hidden="true" />
      </a>
    </section>
  );
}
