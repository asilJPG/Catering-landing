'use client';

import { useState } from 'react';
import { useBooking } from '@/components/global/BookingProvider';
import { Button } from '@/components/ui/Button';
import { SectionHead } from '@/components/ui/SectionHead';
import { TEAM } from '@/data/team';

/** Аккордеон: на широких экранах раскрывается карточка под курсором, на телефоне все карточки открыты. */
export default function Team() {
  const { open } = useBooking();
  const [active, setActive] = useState(0);

  return (
    <section id="team" className="bg-wine px-5 py-24 sm:px-10 lg:px-14 lg:py-36">
      <div className="mx-auto max-w-[96rem]">
        <SectionHead
          eyebrow="Команда"
          title="Люди, которые накрывают *ваш стол*"
        />

        <ul className="mt-14 flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
          {TEAM.map((m, i) => {
            const on = i === active;
            return (
              <li
                key={m.id}
                onMouseEnter={() => setActive(i)}
                onFocusCapture={() => setActive(i)}
                className={`theme-dark group relative h-[28rem] basis-0 overflow-hidden rounded-[2rem] border border-line transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-auto lg:min-w-0 ${
                  on ? 'lg:grow-[4]' : 'lg:grow-[1]'
                } max-lg:basis-auto`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.image}
                  alt={`${m.name}, ${m.role}`}
                  style={{ objectPosition: m.position }}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" aria-hidden="true" />

                {/* Свёрнутая карточка: вертикальная подпись */}
                {!on ? (
                  <>
                    <button
                      type="button"
                      aria-label={`Показать: ${m.name}, ${m.role}`}
                      aria-expanded="false"
                      onClick={() => setActive(i)}
                      className="absolute inset-0 z-10 hidden cursor-pointer lg:block"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-3/5 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent lg:block"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden items-end justify-center gap-3 lg:flex">
                      <p className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap text-[0.8rem] uppercase tracking-[0.28em] text-gold">
                        {m.role}
                      </p>
                      <p className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap font-display text-[1.45rem] leading-none text-ivory">
                        {m.name}
                      </p>
                    </div>
                  </>
                ) : null}

                {/* Раскрытая карточка (на телефоне открыты все) */}
                <div className={`absolute inset-x-0 bottom-0 p-7 sm:p-9 ${on ? '' : 'lg:hidden'}`}>
                  <p className="inline-block rounded-full border border-gold/40 bg-ink/50 px-3 py-1 text-[0.9rem] uppercase tracking-[0.26em] text-gold backdrop-blur">
                    {m.role}
                  </p>
                  <h3 className="mt-4 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] leading-none text-ivory">{m.name}</h3>
                  <Button className="mt-6" onClick={() => open()}>
                    Обсудить событие
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
