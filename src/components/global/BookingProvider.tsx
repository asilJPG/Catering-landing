'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type Preset = { occasion?: string };

type BookingContextValue = {
  isOpen: boolean;
  preset: Preset;
  open: (preset?: Preset) => void;
  close: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [preset, setPreset] = useState<Preset>({});

  const open = useCallback((next: Preset = {}) => {
    setPreset(next);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ isOpen, preset, open, close }), [isOpen, preset, open, close]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking нужно вызывать внутри <BookingProvider>');
  return ctx;
}
