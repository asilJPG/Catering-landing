'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Золотые искры: позиции заданы заранее, чтобы разметка на сервере и в браузере совпадала.
const SPARKS = [
  [8, 22, 5, 0], [16, 70, 3, 2.4], [24, 38, 4, 1.1], [33, 84, 3, 3.6], [41, 16, 5, 0.6],
  [49, 58, 3, 2.9], [57, 90, 4, 1.8], [64, 30, 3, 4.1], [72, 66, 5, 0.9], [79, 12, 3, 3.2],
  [86, 48, 4, 2.0], [93, 78, 3, 1.4], [12, 52, 3, 3.9], [68, 44, 4, 2.6], [88, 26, 3, 0.3],
] as const;

/** Огромный символ AYYOM за заголовком: вращается, его можно схватить и раскрутить, он следует за курсором и растёт, когда экран уезжает. */
export default function HeroEmblem() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const spin = spinRef.current;
        if (!spin) return;

        // Вращение: медленный автоход + инерция после броска. Можно схватить и покрутить мышью или пальцем.
        let rot = 0;
        let velocity = 0; // градусов за кадр
        let dragging = false;
        let lastAngle = 0;
        const AUTO = 0.04;
        const angleAt = (e: PointerEvent) => {
          const r = spin.getBoundingClientRect();
          return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
        };
        const tick = () => {
          if (!dragging) {
            velocity += (AUTO - velocity) * 0.04;
            rot += velocity;
          }
          gsap.set(spin, { rotate: rot });
        };
        gsap.ticker.add(tick);

        const down = (e: PointerEvent) => {
          dragging = true;
          lastAngle = angleAt(e);
          spin.setPointerCapture(e.pointerId);
          spin.style.cursor = 'grabbing';
        };
        const move = (e: PointerEvent) => {
          if (!dragging) return;
          const a = angleAt(e);
          let d = a - lastAngle;
          if (d > 180) d -= 360;
          if (d < -180) d += 360;
          lastAngle = a;
          rot += d;
          velocity = d;
        };
        const up = () => {
          dragging = false;
          spin.style.cursor = 'grab';
        };
        spin.addEventListener('pointerdown', down);
        spin.addEventListener('pointermove', move);
        spin.addEventListener('pointerup', up);
        spin.addEventListener('pointercancel', up);

        // При прокрутке символ увеличивается и тает, как будто мы проваливаемся в него.
        gsap.to(wrapRef.current, {
          scale: 1.7,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: wrapRef.current?.parentElement, start: 'top top', end: 'bottom top', scrub: true },
        });

        return () => {
          gsap.ticker.remove(tick);
          spin.removeEventListener('pointerdown', down);
          spin.removeEventListener('pointermove', move);
          spin.removeEventListener('pointerup', up);
          spin.removeEventListener('pointercancel', up);
        };
      });

      mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
        const x = gsap.quickTo(moveRef.current, 'x', { duration: 1.2, ease: 'power3.out' });
        const y = gsap.quickTo(moveRef.current, 'y', { duration: 1.2, ease: 'power3.out' });
        const onMove = (e: PointerEvent) => {
          x((e.clientX / window.innerWidth - 0.5) * -40);
          y((e.clientY / window.innerHeight - 0.5) * -40);
        };
        window.addEventListener('pointermove', onMove);
        return () => window.removeEventListener('pointermove', onMove);
      });
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden" aria-hidden="true">
      <div ref={moveRef} className="absolute -right-[18vw] top-1/2 size-[min(120vh,92vw)] -translate-y-1/2 lg:-right-[8vw]">
        <div ref={spinRef} className="pointer-events-auto size-full cursor-grab touch-pan-y select-none rounded-full">
          <Image src="/assets/logo-symbol.png" alt="" fill priority sizes="(min-width: 1024px) 70vh, 92vw" className="object-contain opacity-[0.22] drop-shadow-[0_0_40px_rgba(201,164,106,0.35)]" />
        </div>
      </div>

      {SPARKS.map(([left, top, size, delay], i) => (
        <span
          key={i}
          className="hero-spark absolute rounded-full bg-gold"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}
