import type { Metadata } from 'next';
import TableBuilder from '@/components/konstruktor/TableBuilder';

// Черновик: страница доступна только по прямой ссылке. С лендинга на неё никто не ссылается,
// а поисковикам запрещаем её индексировать.
export const metadata: Metadata = {
  title: 'Конструктор стола — AYYOM',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function KonstruktorPage() {
  return <TableBuilder />;
}
