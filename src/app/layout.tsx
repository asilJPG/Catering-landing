import type { Metadata, Viewport } from 'next';
import { Jost, Playfair_Display } from 'next/font/google';
import AppShell from '@/components/global/AppShell';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin', 'cyrillic'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const jost = Jost({
  variable: '--font-jost',
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AYYOM — кейтеринг в Узбекистане',
  description:
    'AYYOM: банкеты, фуршеты и кофе-брейки. Меню, посуда, мебель и команда — одним заказом. Каждый день — праздник.',
  openGraph: {
    title: 'AYYOM — каждый день праздник',
    description: 'Кейтеринг в Узбекистане: банкеты, фуршеты, кофе-брейки.',
    locale: 'ru_RU',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#14050A',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ru" className={`${playfair.variable} ${jost.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
