'use client';

import { gsap } from 'gsap';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { LogoSymbol, LogoWord } from '@/components/brand/Logo';
import { usePrefersReducedMotion } from '@/lib/hooks';

const ReadyContext = createContext(false);

/** true, когда лоадер уехал — после этого запускаем анимации первого экрана. */
export const useSiteReady = () => useContext(ReadyContext);

const MIN_VISIBLE_MS = 1500;
const FAIL_SAFE_MS = 4500;

export function LoaderProvider({ children }: { children: ReactNode }) {
  const [played, setPlayed] = useState(false);
  const [finished, setFinished] = useState(false);
  const reduced = usePrefersReducedMotion();
  // Без анимаций лоадер не нужен совсем: считаем, что всё уже готово.
  const ready = played || reduced;
  const gone = finished || reduced;
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // При «reduced motion» лоадер скрыт и CSS-ом, поэтому не мигает даже до гидрации.
    if (reduced) return;

    const html = document.documentElement;
    html.style.overflow = 'hidden';
    let cancelled = false;
    let tl: gsap.core.Timeline | undefined;

    const intro = gsap.timeline();
    intro
      .fromTo(wordRef.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, 0.25)
      .fromTo(lineRef.current, { scaleX: 0 }, { scaleX: 1, duration: MIN_VISIBLE_MS / 1000, ease: 'power1.inOut' }, 0);

    const minDelay = new Promise<void>((r) => setTimeout(r, MIN_VISIBLE_MS));
    const fonts = document.fonts?.ready ?? Promise.resolve();
    Promise.all([minDelay, fonts]).then(() => {
      if (cancelled) return;
      tl = gsap.timeline({
        onComplete: () => {
          html.style.overflow = '';
          setFinished(true);
        },
      });
      // Занавес уезжает вверх, а содержимое страницы получает сигнал «можно играть».
      tl.to(wordRef.current, { y: -12, opacity: 0, duration: 0.4, ease: 'power2.in' })
        .to(rootRef.current, { yPercent: -100, duration: 1, ease: 'power4.inOut' }, '-=0.1')
        .add(() => setPlayed(true), '-=0.45');
    });

    // Страховка: если кадры почти не идут (фоновая вкладка, экономия батареи) или что-то пошло не так,
    // сайт всё равно открывается — лоадер не может заблокировать страницу надолго.
    const failSafe = setTimeout(() => {
      cancelled = true;
      intro.kill();
      tl?.kill();
      html.style.overflow = '';
      setPlayed(true);
      setFinished(true);
    }, FAIL_SAFE_MS);

    return () => {
      cancelled = true;
      clearTimeout(failSafe);
      intro.kill();
      tl?.kill();
      html.style.overflow = '';
    };
  }, [reduced]);

  return (
    <ReadyContext.Provider value={ready}>
      {gone ? null : (
        <div
          ref={rootRef}
          className="theme-dark site-loader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-wine"
          role="status"
          aria-label="Загрузка"
        >
          <div ref={wordRef} className="flex flex-col items-center gap-8 text-gold">
            <LogoSymbol className="loader-spin size-20" />
            <LogoWord className="text-2xl" />
          </div>
          <div className="absolute bottom-[18%] h-px w-40 overflow-hidden bg-gold/20">
            <div ref={lineRef} className="h-full origin-left bg-gold" />
          </div>
          <noscript>
            <style>{'.site-loader{display:none!important}'}</style>
          </noscript>
        </div>
      )}
      {children}
    </ReadyContext.Provider>
  );
}
