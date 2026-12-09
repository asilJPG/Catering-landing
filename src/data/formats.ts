// Фото-слоты: положите свои снимки в public/slots (с тем же именем) или поменяйте путь здесь.
export const FORMATS = [
  {
    id: 'banquet',
    number: '01',
    title: 'Банкет',
    text: 'Свадьбы, юбилеи, семейные праздники',
    occasion: 'Банкет / юбилей',
    image: '/slots/format-banquet.svg',
  },
  {
    id: 'buffet',
    number: '02',
    title: 'Фуршет',
    text: 'Презентации, открытия, корпоративы',
    occasion: 'Фуршет / презентация',
    image: '/slots/format-buffet.svg',
  },
  {
    id: 'coffee',
    number: '03',
    title: 'Кофе-брейк',
    text: 'Конференции, тренинги, встречи',
    occasion: 'Кофе-брейк / конференция',
    image: '/slots/format-coffee.svg',
  },
] as const;
