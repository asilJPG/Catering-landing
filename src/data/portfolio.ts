// ЗАГЛУШКИ: замените картинки (public/slots/portfolio-XX.svg → свои фото, поправьте путь и размеры),
// названия и категории — на реальные проекты.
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

const sizes: [number, number][] = [
  [800, 1000],
  [800, 600],
  [800, 1200],
  [800, 800],
  [800, 700],
  [800, 1100],
  [800, 600],
  [800, 900],
  [800, 1000],
];
const cats: PortfolioCategory[] = [
  'Свадьбы',
  'Фуршеты',
  'Банкеты',
  'Корпоративы',
  'Кофе-брейки',
  'Свадьбы',
  'Корпоративы',
  'Банкеты',
  'Фуршеты',
];

// Фото со стоков Unsplash (бесплатная лицензия unsplash.com/license) — заменить на снимки своих событий.
const photos = [
  '1769812343531-cfe6bc93905e',
  '1783949397986-87d4fbf2fbea',
  '1763429338698-439aa108e7fb',
  '1672826979217-7156a305acf5',
  '1763647872237-c76e660cf38b',
  '1511795409834-ef04bbd61622',
  '1576842546422-60562b9242ae',
  '1769812343462-84c46af1e156',
  '1633424411431-5eb8d0e96488',
];

export const PORTFOLIO: PortfolioProject[] = sizes.map(([width, height], i) => ({
  id: i + 1,
  category: cats[i],
  img: `https://images.unsplash.com/photo-${photos[i]}?auto=format&fit=crop&w=${width}&h=${height}&q=70`,
  width,
  height,
  title: `Проект ${String(i + 1).padStart(2, '0')}`,
  description: cats[i],
}));
