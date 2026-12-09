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

export const PORTFOLIO: PortfolioProject[] = sizes.map(([width, height], i) => ({
  id: i + 1,
  category: cats[i],
  img: `/slots/portfolio-${String(i + 1).padStart(2, '0')}.svg`,
  width,
  height,
  title: `Проект ${String(i + 1).padStart(2, '0')}`,
  description: cats[i],
}));
