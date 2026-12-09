'use client';

import { Check } from 'lucide-react';
import { useState } from 'react';
import { useBooking } from '@/components/global/BookingProvider';
import CountUp from '@/components/reactbits/CountUp';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { Button } from '@/components/ui/Button';
import { SectionHead } from '@/components/ui/SectionHead';
import { GUESTS, TIERS } from '@/data/pricing';
import { formatNumber, formatPrice } from '@/lib/format';
import { usePrefersReducedMotion } from '@/lib/hooks';

export default function Pricing() {
  const { open } = useBooking();
  const reduced = usePrefersReducedMotion();
  const [tierId, setTierId] = useState<string>(TIERS[1].id);
  const [guests, setGuests] = useState(GUESTS.initial);
  const tier = TIERS.find((t) => t.id === tierId) ?? TIERS[1];
  const total = tier.perGuest * guests;

  return (
    <section id="pricing" className="theme-dark relative z-10 bg-ivory px-5 py-24 text-ink sm:px-10 lg:px-14 lg:py-36">
      <div className="mx-auto max-w-[96rem]">
        <SectionHead
          tone="light"
          eyebrow="Цены"
          title="Фуршет: три уровня *меню*"
          text="Цена за гостя — из наших смет на 100 гостей, с персоналом и арендой инвентаря. Выберите уровень и сдвиньте ползунок."
        />

        <div role="radiogroup" aria-label="Уровень меню" className="mt-14 grid gap-5 lg:grid-cols-3">
          {TIERS.map((t) => {
            const selected = t.id === tierId;
            return (
              <SpotlightCard
                key={t.id}
                className={`rounded-[2rem] p-0 transition-shadow ${selected ? 'shadow-[0_0_0_2px_#6B1730]' : ''}`}
                spotlightColor="rgba(107, 23, 48, 0.22)"
                theme="light"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setTierId(t.id)}
                  className="flex h-full w-full flex-col p-7 text-left sm:p-9"
                >
                  <span className="flex items-center justify-between">
                    <span className="text-[0.72rem] uppercase tracking-[0.3em] text-burgundy">{t.name}</span>
                    <span
                      className={`grid size-6 place-items-center rounded-full border ${
                        selected ? 'border-burgundy bg-burgundy text-ivory' : 'border-ink/20 text-transparent'
                      }`}
                      aria-hidden="true"
                    >
                      <Check className="size-3.5" />
                    </span>
                  </span>
                  <span className="mt-6 font-display text-[clamp(2.2rem,4vw,3.1rem)] leading-none">
                    {formatNumber(t.perGuest)}
                    <span className="mt-2 block font-sans text-sm tracking-normal text-ink/55">сўм / гость</span>
                  </span>
                  <span className="mt-4 text-sm leading-relaxed text-ink/60">{t.blurb}</span>
                  <ul className="mt-7 flex flex-col gap-3 text-[0.92rem] leading-snug text-ink/80">
                    {t.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-burgundy" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </button>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="mt-12 grid items-center gap-10 rounded-[2rem] bg-ink p-7 text-ivory sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <label htmlFor="guests" className="flex items-baseline justify-between text-sm text-ivory/65">
              <span className="uppercase tracking-[0.22em]">Гостей</span>
              <span className="font-display text-3xl text-ivory">{guests}</span>
            </label>
            <input
              id="guests"
              type="range"
              min={GUESTS.min}
              max={GUESTS.max}
              step={GUESTS.step}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="range mt-6 w-full"
            />
            <p className="mt-5 text-sm leading-relaxed text-ivory/50">
              Ориентир по бюджету: {formatPrice(tier.perGuest)} × {guests} гостей. Для другого формата или числа
              гостей пришлём точную смету после заявки.
            </p>
          </div>

          <div className="text-left lg:text-right">
            <p className="text-[0.72rem] uppercase tracking-[0.3em] text-gold">Итого, сўм</p>
            <p className="mt-3 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-none tabular-nums" aria-live="polite">
              {reduced ? (
                formatNumber(total)
              ) : (
                <CountUp to={total} duration={0.9} separator={' '} trigger="load" />
              )}
            </p>
            <Button className="mt-8" onClick={() => open({ occasion: 'Фуршет / презентация' })}>
              Получить смету
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
