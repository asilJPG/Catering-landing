'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { SectionHead } from '@/components/ui/SectionHead';
import { PROCESS } from '@/data/process';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** «От заявки до уборки»: на широких экранах секция закрепляется, а карточки едут вбок вместе со скроллом. */
export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const section = sectionRef.current;
        const track = trackRef.current;
        if (!section || !track) return;

        const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);
        const range = {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
        };

        // Закрепляет секцию только один триггер; линия прогресса идёт по тому же диапазону.
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { ...range, pin: true, scrub: 0.8, anticipatePin: 1 },
        });
        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { ...range, scrub: true } }
        );
      });

      // Шрифты меняют ширину трека — пересчитываем точки после их загрузки.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="theme-dark relative overflow-hidden bg-wine px-5 py-24 sm:px-10 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:px-0 lg:py-0"
    >
      <div className="mx-auto w-full max-w-[96rem] lg:px-14">
        <SectionHead eyebrow="Как проходит" title="От заявки *до уборки*" text="Четыре шага. На каждом вы знаете, что происходит дальше." />
      </div>

      <ol
        ref={trackRef}
        className="mt-14 flex flex-col gap-5 lg:mt-14 lg:w-max lg:flex-row lg:gap-6 lg:pl-14 lg:pr-[10vw] motion-reduce:lg:w-auto motion-reduce:lg:flex-col"
      >
        {PROCESS.map((step) => (
          <li
            key={step.number}
            className="flex shrink-0 flex-col justify-between rounded-[2rem] border border-line bg-gradient-to-br from-wine-2 to-ink p-8 lg:h-[22rem] lg:w-[26rem]"
          >
            <span className="font-display text-7xl leading-none text-gold/35">{step.number}</span>
            <div className="mt-10">
              <h3 className="font-display text-3xl text-ivory">{step.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/65">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div
        className="pointer-events-none absolute inset-x-14 bottom-10 hidden h-px bg-gold/15 lg:block motion-reduce:lg:hidden"
        aria-hidden="true"
      >
        <div ref={barRef} className="h-full origin-left bg-gold" />
      </div>
    </section>
  );
}
