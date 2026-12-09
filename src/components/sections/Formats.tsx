'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useBooking } from '@/components/global/BookingProvider';
import TiltedCard from '@/components/reactbits/TiltedCard';
import { Button } from '@/components/ui/Button';
import { SectionHead } from '@/components/ui/SectionHead';
import { FORMATS } from '@/data/formats';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/hooks';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Formats() {
  const { open } = useBooking();
  const reduced = usePrefersReducedMotion();
  const fine = useFinePointer();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // На широких экранах без «reduced motion» секция закрепляется, а карточки едут вбок вместе со скроллом.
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

        // Закрепляем секцию только одним триггером: карточки едут вбок по мере скролла.
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { ...range, pin: true, scrub: 0.8, anticipatePin: 1 },
        });
        // Тонкая линия прогресса идёт по тому же диапазону, но сама ничего не закрепляет.
        gsap.fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { ...range, scrub: true } }
        );
      });

      // Шрифты и картинки меняют ширину трека — пересчитываем точки после их загрузки.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="formats"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink px-5 py-24 sm:px-10 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:px-0 lg:py-0"
    >
      <div className="mx-auto w-full max-w-[88rem] lg:px-16">
        <SectionHead
          eyebrow="Форматы"
          title="Три формата — одно качество"
          text="Выберите, как будет проходить событие. Меню, посуду, мебель и команду подберём под него."
        />
      </div>

      <div
        ref={trackRef}
        className="mt-14 flex flex-col gap-20 lg:mt-12 lg:w-max lg:flex-row lg:gap-24 lg:pl-16 lg:pr-[12vw] motion-reduce:lg:w-auto motion-reduce:lg:flex-col"
      >
        {FORMATS.map((f) => (
          <article
            key={f.id}
            className="flex shrink-0 flex-col items-center gap-8 lg:w-[min(86vw,60rem)] lg:flex-row lg:gap-14"
          >
            <div className="w-full max-w-[20rem] sm:max-w-[22rem] lg:w-[22rem]">
              <TiltedCard
                imageSrc={f.image}
                altText={`${f.title} — место для фото`}
                captionText={f.title}
                containerHeight="min(60vh, 28rem)"
                containerWidth="100%"
                imageHeight="100%"
                imageWidth="100%"
                rotateAmplitude={fine && !reduced ? 12 : 0}
                scaleOnHover={fine && !reduced ? 1.05 : 1}
                showTooltip={false}
                radius={24}
              />
            </div>

            <div className="max-w-md text-center lg:text-left">
              <p className="font-display text-6xl text-gold/40">{f.number}</p>
              <h3 className="mt-2 font-display text-[clamp(2.4rem,4.5vw,3.6rem)] leading-none">{f.title}</h3>
              <p className="mt-5 leading-relaxed text-ivory/65">{f.text}</p>
              <Button className="mt-8" onClick={() => open({ occasion: f.occasion })}>
                Выбрать формат
              </Button>
            </div>
          </article>
        ))}
      </div>

      <div
        className="pointer-events-none absolute inset-x-5 bottom-8 hidden h-px bg-gold/15 lg:block motion-reduce:lg:hidden"
        aria-hidden="true"
      >
        <div ref={barRef} className="h-full origin-left bg-gold" />
      </div>
    </section>
  );
}
