// Контакты и ссылки. Пустые поля на сайте не показываются — впишите настоящие, когда они появятся.
export const SITE = {
  name: 'AYYOM',
  headline: 'Каждый день — праздник',
  region: 'Узбекистан',
  phone: '', // например '+998 90 000 00 00'
  email: '', // корпоративная почта
  telegram: '', // например 'https://t.me/ayyom'
  instagram: '', // например 'https://instagram.com/ayyom'
  address: '',
  hours: '',
};

export const NAV = [
  { label: 'Форматы', link: '#formats' },
  { label: 'Меню', link: '#menu' },
  { label: 'Портфолио', link: '#portfolio' },
  { label: 'Команда', link: '#team' },
  { label: 'Цены', link: '#pricing' },
  { label: 'Отзывы', link: '#reviews' },
  { label: 'Журнал', link: '#journal' },
  { label: 'Контакты', link: '#contacts' },
];

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}
