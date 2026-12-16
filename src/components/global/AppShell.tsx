'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import BookingDrawer, { type BookingMenu } from './BookingDrawer';
import BrandMark from './BrandMark';
import { BookingProvider } from './BookingProvider';
import { LoaderProvider } from './LoaderProvider';
import PillNav from './PillNav';
import ScrollProgress from './ScrollProgress';
import SiteMenu from './SiteMenu';
import SmoothScroll from './SmoothScroll';

/** Всё глобальное: лоадер, прогресс скролла, курсор, меню и форма заявки. */
/** Страницы-черновики, которые живут отдельно от лендинга: без лоадера, меню и летающего логотипа. */
const BARE_PAGES = ['/konstruktor'];

export default function AppShell({ children, menu }: { children: ReactNode; menu: BookingMenu }) {
  const pathname = usePathname();
  if (BARE_PAGES.some((p) => pathname === p || pathname?.startsWith(`${p}/`))) {
    return (
      <BookingProvider>
        {children}
        <BookingDrawer menu={menu} />
      </BookingProvider>
    );
  }

  return (
    <LoaderProvider>
      <BookingProvider>
        <a
          href="#main"
          className="sr-only z-[120] rounded bg-gold px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Перейти к содержанию
        </a>
        <SmoothScroll />
        <ScrollProgress />
        {/* Стеклянная полоса под логотипом и кнопкой меню на телефоне: читается и на тёмных, и на светлых блоках. */}
        <div
          aria-hidden="true"
          className="theme-dark pointer-events-none fixed inset-x-0 top-0 z-30 h-20 border-b border-line bg-ink/85 backdrop-blur-xl lg:hidden"
        />
        <PillNav />
        <BrandMark />
        <SiteMenu />
        {children}
        <BookingDrawer menu={menu} />
      </BookingProvider>
    </LoaderProvider>
  );
}
