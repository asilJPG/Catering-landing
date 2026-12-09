'use client';

import { useBooking } from '@/components/global/BookingProvider';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { Button } from '@/components/ui/Button';
import { SectionHead } from '@/components/ui/SectionHead';
import { TIERS } from '@/data/pricing';
import { formatNumber } from '@/lib/format';

export default function Pricing() {
  const { open } = useBooking();

  return (
    <section id="pricing" className="theme-dark relative z-10 bg-ivory px-5 py-24 text-ink sm:px-10 lg:px-14 lg:py-36">
      <div className="mx-auto max-w-[96rem]">
        <SectionHead tone="light" eyebrow="Цены" title="Фуршет: три уровня *меню*" />

        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {TIERS.map((t) => (
            <li key={t.id}>
              <SpotlightCard className="h-full rounded-[2rem] p-0" spotlightColor="rgba(107, 23, 48, 0.22)" theme="light">
                <div className="flex h-full flex-col p-7 sm:p-9">
                  <span className="text-[0.9rem] uppercase tracking-[0.3em] text-burgundy">{t.name}</span>
                  <span className="mt-6 font-display text-[clamp(2.2rem,4vw,3.1rem)] leading-none text-ink">
                    {formatNumber(t.perGuest)}
                    <span className="mt-2 block font-sans text-[0.95rem] tracking-normal text-ink/75">сўм / гость</span>
                  </span>
                  <ul className="mt-7 flex flex-col gap-3 text-[0.92rem] leading-snug text-ink/85">
                    {t.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-burgundy" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-auto self-start" onClick={() => open({ occasion: 'Фуршет / презентация' })}>
                    Получить смету
                  </Button>
                </div>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
