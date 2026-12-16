'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { EventFormatId } from '@/data/eventMenus';

type MenuFormatContextValue = {
  format: EventFormatId;
  setFormat: (f: EventFormatId) => void;
  /** Выбрать формат и прокрутить к меню — так работают карточки «Форматов». */
  showMenu: (f: EventFormatId) => void;
};

const MenuFormatContext = createContext<MenuFormatContextValue | null>(null);

export function MenuFormatProvider({ children }: { children: ReactNode }) {
  const [format, setFormat] = useState<EventFormatId>('banquet');

  const showMenu = useCallback((f: EventFormatId) => {
    setFormat(f);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('menu')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const value = useMemo(() => ({ format, setFormat, showMenu }), [format, showMenu]);
  return <MenuFormatContext.Provider value={value}>{children}</MenuFormatContext.Provider>;
}

export function useMenuFormat(): MenuFormatContextValue {
  const ctx = useContext(MenuFormatContext);
  if (!ctx) throw new Error('useMenuFormat нужно вызывать внутри <MenuFormatProvider>');
  return ctx;
}
