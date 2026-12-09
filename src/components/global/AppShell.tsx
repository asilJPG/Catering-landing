'use client';

import type { ReactNode } from 'react';
import BookingDrawer from './BookingDrawer';
import { BookingProvider } from './BookingProvider';
import Cursor from './Cursor';
import { LoaderProvider } from './LoaderProvider';
import ScrollProgress from './ScrollProgress';
import SiteMenu from './SiteMenu';

/** Всё глобальное: лоадер, прогресс скролла, курсор, меню и форма заявки. */
export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <LoaderProvider>
      <BookingProvider>
        <a
          href="#main"
          className="sr-only z-[120] rounded bg-gold px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Перейти к содержанию
        </a>
        <ScrollProgress />
        <Cursor />
        {/* Мягкая подложка под плавающим логотипом и кнопкой меню, чтобы они не сливались с текстом. */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-30 h-24 bg-gradient-to-b from-ink via-ink/60 to-transparent"
        />
        <SiteMenu />
        {children}
        <BookingDrawer />
      </BookingProvider>
    </LoaderProvider>
  );
}
