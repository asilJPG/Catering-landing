// Реальные фото событий лежат в public/portfolio. Чтобы добавить новое — положите файл туда
// и добавьте строку в PORTFOLIO (путь, размеры, название, категория).
export const PORTFOLIO_CATEGORIES = ['Свадьбы', 'Корпоративы', 'Фуршеты', 'Банкеты', 'Кофе-брейки'] as const;
export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type PortfolioProject = {
  id: number;
  category: PortfolioCategory;
  img: string;
  width: number;
  height: number;
  title: string;
  description: string;
};

export const PORTFOLIO: PortfolioProject[] = [
  {
    id: 1,
    category: 'Банкеты',
    img: '/portfolio/event-01.webp',
    width: 1000,
    height: 1778,
    title: 'Банкетный стол',
    description: 'Фрукты, закуски и напитки на круглом столе',
  },
  {
    id: 2,
    category: 'Банкеты',
    img: '/portfolio/event-04.webp',
    width: 960,
    height: 1280,
    title: 'Фруктовая ваза',
    description: 'Фрукты, орехи и ягоды на золотом блюде',
  },
  {
    id: 3,
    category: 'Фуршеты',
    img: '/portfolio/event-05.webp',
    width: 589,
    height: 1046,
    title: 'Фуршетная линия',
    description: 'Канапе, десерты и мармиты с горячим',
  },
  {
    id: 4,
    category: 'Банкеты',
    img: '/portfolio/event-02.webp',
    width: 1000,
    height: 1778,
    title: 'Сухофрукты и напитки',
    description: 'Финики с орехами, инжир и прохладительные напитки',
  },
  {
    id: 5,
    category: 'Фуршеты',
    img: '/portfolio/event-06.webp',
    width: 590,
    height: 1165,
    title: 'Фуршет в зале',
    description: 'Десерты, канапе и фрукты на ярусах',
  },
  {
    id: 6,
    category: 'Банкеты',
    img: '/portfolio/event-07.webp',
    width: 720,
    height: 1280,
    title: 'Длинный банкетный стол',
    description: 'Закуски, фрукты и орехи на весь стол',
  },
  {
    id: 7,
    category: 'Банкеты',
    img: '/portfolio/event-03.webp',
    width: 1000,
    height: 1778,
    title: 'Сервировка стола',
    description: 'Закуски, орехи, ягоды и посуда с золотой каймой',
  },
  {
    id: 8,
    category: 'Банкеты',
    img: '/portfolio/event-08.webp',
    width: 1000,
    height: 1778,
    title: 'Сырная тарелка',
    description: 'Сыры, мёд, ягоды и свежая зелень',
  },
  {
    id: 9,
    category: 'Фуршеты',
    img: '/portfolio/event-10.webp',
    width: 720,
    height: 1280,
    title: 'Ярусы с канапе',
    description: 'Закуски, эклеры и фруктовая композиция',
  },
  {
    id: 10,
    category: 'Банкеты',
    img: '/portfolio/event-09.webp',
    width: 960,
    height: 1280,
    title: 'Салат с хлебной корзинкой',
    description: 'Говядина, овощи и укроп',
  },
  {
    id: 11,
    category: 'Фуршеты',
    img: '/portfolio/event-11.webp',
    width: 720,
    height: 1280,
    title: 'Тарталетки и эклеры',
    description: 'Закуски с красной икрой и фрукты',
  },
  {
    id: 12,
    category: 'Фуршеты',
    img: '/portfolio/event-12.webp',
    width: 960,
    height: 1280,
    title: 'Канапе и шпажки',
    description: 'Оливки, сыр, овощи и закуски в стаканчиках',
  },
];
