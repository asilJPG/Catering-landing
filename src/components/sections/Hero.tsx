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
  ['Посуда, мебель, команда', 'Всё одним заказом и одной сметой'],
  ['Меню и цены — на сайте', 'Видно сразу, без «уточняйте у менеджера»'],
] as const;

const H1_CLASS =
  'font-display text-[clamp(3.1rem,9vw,9rem)] leading-[0.95] tracking-tight text-ivory';

export default function Hero() {
  const ready = useSiteReady();
  const reduced = usePrefersReducedMotion();
  const { open } = useBooking();

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-10 pt-36 sm:px-10 lg:px-16"
    >
      {/* Фон: северное сияние в бордовом и золотом */}
      <div className="absolute inset-0 -z-10 bg-ink" aria-hidden="true">
        <Aurora
          colorStops={['#5B0F23', '#C9A46A', '#2A0D17']}
          amplitude={1.1}
          blend={0.75}
          speed={0.5}
          height={0.75}
          glow={0.9}
          brightness={0.95}
          mouseInteraction={false}
          intro={!reduced}
          paused={reduced}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink" />
      </div>

      <div className="mx-auto w-full max-w-[88rem]">
        <p className="mb-6 flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.36em] text-gold">
          <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
          Кейтеринг · {SITE.region}
        </p>

        {ready && !reduced ? (
          <SplitText
            text={SITE.headline}
            tag="h1"
            className={H1_CLASS}
            splitType="words"
            effect="rise"
            mask
            trigger="load"
            delay={140}
            duration={1.2}
          />
        ) : (
          <h1 className={`${H1_CLASS} ${ready || reduced ? '' : 'opacity-0'}`}>{SITE.headline}</h1>
        )}

        <div className="mt-10 grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-ivory/70">
              Банкеты, фуршеты и кофе-брейки: меню, посуда, мебель и команда — одним заказом. Выберите формат
              и сразу увидите, сколько это стоит.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button onClick={() => open()}>Рассчитать событие</Button>
              <LinkButton href="#menu" variant="ghost">
                Смотреть меню
              </LinkButton>
            </div>
          </div>

          <SpotlightCard
            className="cursor-target rounded-3xl p-7"
            spotlightColor="rgba(201, 164, 106, 0.28)"
            theme="dark"
          >
            <ul className="flex flex-col gap-6">
              {FACTS.map(([title, text]) => (
                <li key={title}>
                  <p className="font-display text-xl text-gold">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/60">{text}</p>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
