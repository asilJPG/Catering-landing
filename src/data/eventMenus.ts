// Меню под формат мероприятия: у банкета, фуршета и кофе-брейка свой набор блюд
// и свой порядок подачи (по просьбе заказчика: сначала закуски, потом салаты,
// супы, горячее и так до напитков). Сами блюда, цены и составы берутся из menu.ts
// по id — здесь только какие блюда в каком формате и в каком порядке их подают.

import { PRICE_SECTIONS, type PriceItem } from '@/data/menu';

export type EventFormatId = 'banquet' | 'buffet' | 'coffee';

type CourseDef = { id: string; title: string; itemIds: string[] };

type EventMenuDef = {
  id: EventFormatId;
  title: string;
  /** Повод в форме заявки, как в formats.ts. */
  occasion: string;
  lead: string;
  courses: CourseDef[];
};

export type Course = { id: string; title: string; items: PriceItem[] };
export type EventMenu = Omit<EventMenuDef, 'courses'> & { courses: Course[] };

const EVENT_MENU_DEFS: EventMenuDef[] = [
  {
    id: 'banquet',
    title: 'Банкет',
    occasion: 'Банкет / юбилей',
    lead: 'Гости за столами, блюда подаём по очереди: от холодных закусок до чая и десертов.',
    courses: [
      {
        id: 'cold',
        title: 'Холодные закуски',
        itemIds: ['pl-meat-uz', 'pl-tandir', 'pl-norin', 'pl-fish', 'pl-cheese', 'pl-veg', 'pl-olives', 'pl-bread'],
      },
      { id: 'salads', title: 'Салаты', itemIds: ['sl-beef', 'sl-eggplant', 'sl-nest', 'sl-spring', 'sl-greek', 'sl-arugula'] },
      { id: 'hot-starters', title: 'Горячие закуски', itemIds: ['hot-samsa-meat', 'hot-crispy-chicken', 'hot-pirozhki'] },
      { id: 'soups', title: 'Первое', itemIds: ['hot-shurpa'] },
      { id: 'mains', title: 'Второе', itemIds: ['hot-plov'] },
      { id: 'fruits', title: 'Фрукты', itemIds: ['fr-assorted', 'fr-melon', 'fr-grape', 'fr-peach', 'fr-vase'] },
      { id: 'sweets', title: 'Орехи и сладости', itemIds: ['nt-pistachio', 'nt-almond', 'nt-cashew', 'nt-pecan', 'nt-dried', 'nt-candy'] },
      { id: 'desserts', title: 'Десерты', itemIds: ['ds-cake-plate', 'ds-eclair', 'ds-macaron'] },
      {
        id: 'drinks',
        title: 'Напитки',
        itemIds: ['dr-mojito', 'dr-lemonade', 'dr-juice', 'dr-cola', 'dr-fanta', 'dr-water', 'dr-tea', 'dr-espresso', 'dr-lemon'],
      },
    ],
  },
  {
    id: 'buffet',
    title: 'Фуршет',
    occasion: 'Фуршет / презентация',
    lead: 'Гости стоят и общаются, всё на один укус: канапе, мини-самса, пирожные.',
    courses: [
      {
        id: 'canapes',
        title: 'Канапе и брускетты',
        itemIds: [
          'cn-canape-beef',
          'cn-canape-cheese',
          'cn-canape-greek',
          'cn-tart-caviar',
          'cn-tart-salmon',
          'cn-brus-beef',
          'cn-brus-salmon',
          'cn-brus-turkey',
        ],
      },
      { id: 'sandwiches', title: 'Мини-сэндвичи', itemIds: ['cn-sandwich', 'cn-club'] },
      {
        id: 'platters',
        title: 'Плато и нарезки',
        itemIds: ['pl-meat-deli', 'pl-cheese-big', 'pl-veg-big', 'pl-olives'],
      },
      {
        id: 'hot-starters',
        title: 'Горячие закуски',
        itemIds: ['hot-samsa-meat', 'hot-samsa-chicken', 'hot-samsa-pumpkin', 'hot-samsa-greens', 'hot-crispy-chicken'],
      },
      { id: 'fruits', title: 'Фрукты', itemIds: ['fr-skewers', 'fr-cup', 'fr-strawberry', 'fr-cherry', 'fr-platter'] },
      {
        id: 'desserts',
        title: 'Десерты',
        itemIds: ['ds-fruit', 'ds-chocolate', 'ds-coffee', 'ds-eclair', 'ds-macaron', 'ds-hedgehog', 'ds-citrus-tart'],
      },
      {
        id: 'drinks',
        title: 'Напитки',
        itemIds: ['dr-mojito', 'dr-lemonade', 'dr-juice', 'dr-water', 'dr-espresso', 'dr-tea'],
      },
    ],
  },
  {
    id: 'coffee',
    title: 'Кофе-брейк',
    occasion: 'Кофе-брейк / конференция',
    lead: 'Короткий перерыв между сессиями: выпечка, сладкое, кофе и чай.',
    courses: [
      { id: 'savory', title: 'Сытное', itemIds: ['cn-sandwich', 'cn-club', 'hot-samsa-meat', 'hot-samsa-chicken', 'hot-pirozhki'] },
      { id: 'pastry', title: 'Выпечка', itemIds: ['ds-croissant', 'ds-orange-cookie', 'ds-lemon-cookie', 'ds-oat-cookie'] },
      { id: 'desserts', title: 'Десерты', itemIds: ['ds-fruit', 'ds-chocolate', 'ds-coffee', 'ds-eclair', 'ds-macaron'] },
      { id: 'fruits', title: 'Фрукты', itemIds: ['fr-cup', 'fr-skewers'] },
      { id: 'drinks', title: 'Напитки', itemIds: ['dr-espresso', 'dr-instant', 'dr-tea', 'dr-lemon', 'dr-water', 'dr-juice'] },
    ],
  },
];

const ITEMS_BY_ID = new Map<string, PriceItem>(
  PRICE_SECTIONS.filter((s) => s.group === 'menu').flatMap((s) => s.items.map((i) => [i.id, i] as const)),
);

export const EVENT_MENUS: EventMenu[] = EVENT_MENU_DEFS.map((def) => ({
  ...def,
  courses: def.courses
    .map((c) => ({
      id: c.id,
      title: c.title,
      items: c.itemIds.map((id) => ITEMS_BY_ID.get(id)).filter((i): i is PriceItem => Boolean(i)),
    }))
    .filter((c) => c.items.length > 0),
}));

/** Посуда, мебель и персонал — общие для всех форматов, идут после блюд. */
export const SERVICE_SECTIONS = PRICE_SECTIONS.filter((s) => s.group === 'service');

export function isEventFormatId(v: string): v is EventFormatId {
  return v === 'banquet' || v === 'buffet' || v === 'coffee';
}
