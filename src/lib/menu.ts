import { cacheLife } from 'next/cache';
import { PRICE_SECTIONS, type PriceSection } from '@/data/menu';

const CRM_MENU_URL = process.env.CRM_MENU_URL ?? 'https://scintillating-minnow-984.eu-west-1.convex.site/landing/menu';

export type MenuFormat = { id: string; label: string };
export type MenuData = { sections: PriceSection[]; formats: MenuFormat[]; source: 'crm' | 'fallback' };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const str = (v: unknown) => (typeof v === 'string' ? v : '');

/** Приводит ответ CRM к структуре сайта; всё непонятное отбрасывает. */
function normalize(raw: unknown): MenuData | null {
  if (!isObj(raw) || !Array.isArray(raw.sections)) return null;
  const sections: PriceSection[] = [];
  for (const s of raw.sections) {
    if (!isObj(s) || !str(s.id) || !str(s.name) || !Array.isArray(s.items)) continue;
    const items = s.items.flatMap((i) => {
      if (!isObj(i) || !str(i.id) || !str(i.name) || typeof i.price !== 'number' || !Number.isFinite(i.price)) return [];
      return [
        {
          id: str(i.id),
          name: str(i.name),
          note: str(i.description) || undefined,
          unit: str(i.unit),
          price: i.price,
          formats: Array.isArray(i.formats) ? i.formats.filter((f): f is string => typeof f === 'string') : undefined,
          imageUrl: str(i.imageUrl) || undefined,
        },
      ];
    });
    if (items.length === 0) continue;
    sections.push({ id: str(s.id), title: str(s.name), group: s.type === 'service' ? 'service' : 'menu', items });
  }
  if (sections.length === 0) return null;
  const formats = Array.isArray(raw.formats)
    ? raw.formats.flatMap((f) => (isObj(f) && str(f.id) && str(f.label) ? [{ id: str(f.id), label: str(f.label) }] : []))
    : [];
  return { sections: sortSections(sections), formats, source: 'crm' };
}

/** Порядок разделов как на столе: закуски, салаты, горячее, фрукты, сладкое, напитки; затем посуда, мебель, персонал. */
const ORDER: RegExp[] = [
  /ассорти|плато|нарезк/i,
  /канап|брускет|тарталет/i,
  /салат/i,
  /горячие закуски|горячая закуска/i,
  /горяч|основн/i,
  /фрукт|ягод/i,
  /орех|сладост|конфет/i,
  /десерт|торт|пирож/i,
  /напит|кофе|чай/i,
  /посуд|оборуд/i,
  /мебел|текстил/i,
];
function rank(s: PriceSection): number {
  const i = ORDER.findIndex((re) => re.test(s.title));
  // неизвестные разделы: блюда — перед посудой, услуги — в самом конце
  return i >= 0 ? i : s.group === 'menu' ? 7.5 : 99;
}
function sortSections(list: PriceSection[]): PriceSection[] {
  // «Персонал» на сайте не показываем: это услуга, её считает менеджер.
  return list
    .filter((s) => !/персонал|официант/i.test(s.title)).sort((a, b) => (a.group === b.group ? rank(a) - rank(b) : a.group === 'menu' ? -1 : 1));
}

/** Меню из CRM, обновляется раз в минуту. Если CRM не отвечает — запасное меню из src/data/menu.ts. */
export async function getMenu(): Promise<MenuData> {
  'use cache';
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  try {
    const res = await fetch(CRM_MENU_URL, { signal: AbortSignal.timeout(5000) });
    if (res.ok) {
      const data = normalize(await res.json());
      if (data) return data;
    }
  } catch {
    // CRM недоступна — ниже отдаём запасное меню
  }
  return { sections: sortSections(PRICE_SECTIONS), formats: [], source: 'fallback' };
}
