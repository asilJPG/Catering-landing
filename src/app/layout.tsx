import type { Metadata, Viewport } from 'next';
import { Jost, Playfair_Display } from 'next/font/google';
import AppShell from '@/components/global/AppShell';
import { getMenu } from '@/lib/menu';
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

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const { sections, formats } = await getMenu();
  // В форму заявки идут только блюда и напитки (без посуды, мебели и персонала), без лишних полей.
  const dishes = sections
    .filter((s) => s.group === 'menu')
    .map((s) => ({ id: s.id, title: s.title, items: s.items.map((i) => ({ id: i.id, name: i.name, note: i.note, formats: i.formats })) }));
  return (
    <html lang="ru" className={`${playfair.variable} ${jost.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <AppShell menu={{ sections: dishes, formats }}>{children}</AppShell>
      </body>
    </html>
  );
}
