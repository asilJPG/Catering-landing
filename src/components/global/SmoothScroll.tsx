'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useRef } from 'react';
import { useBooking } from './BookingProvider';

gsap.registerPlugin(ScrollTrigger);

/** Текущий Lenis: нужен, чтобы другие блоки докручивали страницу через него, а не мимо него. */
let current: Lenis | null = null;
export const getLenis = () => current;

/** Плавная («инерционная») прокрутка страницы, согласованная с GSAP ScrollTrigger. */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const { isOpen } = useBooking();

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true });
    lenisRef.current = lenis;
    current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      if (current === lenis) current = null;
    };
  }, []);

  // Пока открыта форма заявки, страница под ней не должна ехать.
  useEffect(() => {
    if (isOpen) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [isOpen]);

  return null;
}
