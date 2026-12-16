'use client';

import { useSyncExternalStore } from 'react';
import { REDUCED_QUERY } from '@/lib/motion';

/**
 * Подписка на media query без рассинхрона гидрации: на сервере всегда `server`,
 * после гидрации React сам перерисует компонент с реальным значением.
 */
function useMedia(query: string, server = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => server
  );
}

/** Пользователь просит поменьше анимации (системная настройка). */
export const usePrefersReducedMotion = () => useMedia(REDUCED_QUERY);

/** Мышь/трекпад с наведением — для кастомного курсора и tilt-эффектов. */
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');

/** Широкий экран — включаем горизонтальный pin-скролл. */
export const useIsDesktop = () => useMedia('(min-width: 1024px)');

/**
 * Значение, которое можно вычислить только в браузере (текущая дата и т.п.).
 * На сервере и при гидрации — null, затем React сам подставит настоящее значение.
 * `get` должен возвращать примитив: так значение стабильно между вызовами.
 */
export function useClientValue<T extends string | number>(get: () => T): T | null {
  return useSyncExternalStore(
    () => () => {},
    get,
    () => null
  );
}
