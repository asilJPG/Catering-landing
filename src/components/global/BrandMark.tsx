'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useRef } from 'react';
import { useSiteReady } from '@/components/global/LoaderProvider';
import { MOTION_OK_QUERY, REDUCED_QUERY } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const RATIO = 332 / 1132; // высота / ширина логотипа
const FLY_SCREENS = 0.9; // сколько экранов прокрутки занимает перелёт

/**
 * Логотип AYYOM, который живёт на фиксированном слое: на первом экране он большой и по центру
 * (на месте #hero-logo-anchor), а при прокрутке уменьшается и «переезжает» в шапку.
 * Золотая волна под надписью переливается и чуть дышит.
 */
export default function BrandMark() {
  const ref = useRef<HTMLAnchorElement>(null);
  const ready = useSiteReady();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const root = document.documentElement;
      const dock = () => {
        const lg = window.matchMedia('(min-width: 1024px)').matches;
        const w = lg ? 144 : 112;
        // Координаты места в шапке: на десктопе внутри левой пилюли, на телефоне в левой части полосы.
        return { w, x: lg ? 52 : 20, y: lg ? 30 : (80 - w * RATIO) / 2 };
      };

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK_QUERY, () => {
        let x0 = 0;
        let y0 = 0;
        let w0 = 1;
        let d = dock();
        const state = { p: 0 };
        const ease = gsap.parseEase('power3.inOut');

        const apply = () => {
          const e = ease(state.p);
          root.style.setProperty('--fly', String(Math.min(1, state.p * 2.2)));
          gsap.set(el, {
            x: x0 + (d.x - x0) * e,
            y: y0 + (d.y - y0) * e,
            scale: 1 + (d.w / w0 - 1) * e,
          });
          const t = Math.max(0, Math.min(1, (state.p - 0.3) / 0.7));
          root.style.setProperty('--dock', String(t * t * (3 - 2 * t))); // плавное проявление пилюли
        };

        const measure = () => {
          d = dock();
          const anchor = document.getElementById('hero-logo-anchor');
          const r = anchor?.getBoundingClientRect();
          w0 = r && r.width > 0 ? r.width : d.w;
          x0 = r ? r.left : d.x;
          y0 = r ? r.top + window.scrollY : d.y;
          el.style.width = `${w0}px`;
          gsap.set(el, { transformOrigin: '0 0', opacity: 1 });
          apply();
        };

        measure();
        gsap.to(state, {
          p: 1,
          ease: 'none',
          onUpdate: apply,
          scrollTrigger: {
            start: 0,
            end: () => window.innerHeight * FLY_SCREENS,
            scrub: 1.2,
            invalidateOnRefresh: true,
            onRefresh: measure,
          },
        });
        const onResize = () => measure();
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
      });

      // «Меньше движения»: на первом экране большой логотип стоит статично (в Hero), а в шапке
      // логотип появляется, только когда пролистали ниже первого экрана.
      mm.add(REDUCED_QUERY, () => {
        const place = () => {
          const d = dock();
          el.style.width = `${d.w}px`;
          gsap.set(el, { transformOrigin: '0 0', x: d.x, y: d.y, scale: 1 });
          const past = window.scrollY > window.innerHeight * 0.5;
          el.style.opacity = past ? '1' : '0';
          el.style.pointerEvents = past ? 'auto' : 'none';
          root.style.setProperty('--dock', past ? '1' : '0');
        };
        place();
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, { passive: true });
        return () => {
          window.removeEventListener('resize', place);
          window.removeEventListener('scroll', place);
        };
      });

      return () => {
        root.style.removeProperty('--dock');
        root.style.removeProperty('--fly');
      };
    },
    { scope: ref }
  );

  return (
    <a
      ref={ref}
      href="#top"
      aria-label="AYYOM Catering — наверх"
      className="fixed left-0 top-0 z-[55] block opacity-0 will-change-transform"
    >
      <span className="relative block w-full" style={{ aspectRatio: '1132 / 332' }}>
        <Image src="/assets/logo-base.svg" alt="" fill priority sizes="(min-width: 1024px) 704px, 86vw" className="object-contain" />
        <span className={`brand-swoosh ${ready ? 'brand-swoosh-in' : ''}`} aria-hidden="true" />
      </span>
    </a>
  );
}
