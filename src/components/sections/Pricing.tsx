'use client';

import { useBooking } from '@/components/global/BookingProvider';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { Button } from '@/components/ui/Button';
import { SectionHead } from '@/components/ui/SectionHead';
import { TIERS } from '@/data/pricing';

export default function Pricing() {
  const { open } = useBooking();

  return (
    <section id="pricing" className="theme-dark relative z-10 bg-ivory px-5 py-24 text-ink sm:px-10 lg:px-14 lg:py-36">
      <div className="mx-auto max-w-[96rem]">
        <SectionHead tone="light" eyebrow="Уровни" title="Фуршет: три уровня *меню*" />

        <ul className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {TIERS.map((t) => {
            const popular = 'popular' in t && t.popular;
            return (
              <li key={t.id} className={popular ? 'lg:-my-3' : ''}>
                <SpotlightCard className="h-full rounded-[2rem] !p-0" spotlightColor="rgba(107, 23, 48, 0.22)" theme="light">
                  <div className="flex h-full flex-col">
                    {/* коллаж из трёх фото тарифа */}
                    <div className="relative grid h-44 grid-cols-[1.4fr_1fr] grid-rows-2 gap-1 overflow-hidden rounded-t-[2rem]">
                      {t.photos.map((src, i) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={src}
                          src={src}
                          alt=""
                          loading="lazy"
                          className={`size-full object-cover ${i === 0 ? 'row-span-2' : ''}`}
                        />
                      ))}
                      {popular ? (
                        <span className="absolute left-4 top-4 rounded-full bg-burgundy px-3.5 py-1.5 text-[0.8rem] uppercase tracking-[0.2em] text-ivory shadow-lg">
                          Популярный
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <span className="text-[0.9rem] uppercase tracking-[0.3em] text-burgundy">{t.name}</span>

                      <p className="mt-5 text-[0.8rem] uppercase tracking-[0.22em] text-ink/55">Меню</p>
                      <ul className="mt-3 flex flex-col gap-2.5 text-[0.92rem] leading-snug text-ink/85">
                        {t.menu.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span className="mt-2 size-1 shrink-0 rounded-full bg-burgundy" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-6 border-t border-ink/10 pt-5 text-[0.8rem] uppercase tracking-[0.22em] text-ink/55">Сервис</p>
                      <ul className="mt-3 flex flex-col gap-2.5 text-[0.92rem] leading-snug text-ink/85">
                        {t.service.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span className="mt-2 size-1 shrink-0 rounded-full bg-burgundy" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-8">
                        <Button onClick={() => open({ occasion: 'Фуршет / презентация' })}>Рассчитать</Button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
