import { cacheLife } from 'next/cache';
import { PORTFOLIO, PORTFOLIO_CATEGORIES, type PortfolioProject } from '@/data/portfolio';

const CRM_PORTFOLIO_URL =
  process.env.CRM_PORTFOLIO_URL ?? 'https://catering-crm-two.vercel.app/landing/portfolio';

export type PortfolioData = { categories: string[]; items: PortfolioProject[]; source: 'crm' | 'fallback' };

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const str = (v: unknown) => (typeof v === 'string' ? v : '');

// Ролики CRM не отдаёт, они лежат на сайте (public/portfolio) и показываются вместе с фото из CRM.
const LOCAL_VIDEOS = PORTFOLIO.filter((p) => p.video);

function fromCrm(raw: unknown): PortfolioData | null {
  if (!isObj(raw) || !Array.isArray(raw.items) || !Array.isArray(raw.categories)) return null;
  const labels = new Map<string, string>();
  for (const c of raw.categories) if (isObj(c) && str(c.id) && str(c.label)) labels.set(str(c.id), str(c.label));

  const photos: PortfolioProject[] = raw.items.flatMap((i) => {
    if (!isObj(i) || !str(i.imageUrl)) return [];
    const category = labels.get(str(i.category)) ?? '';
    const title = str(i.title);
    return [
      {
        id: str(i.id) || str(i.imageUrl),
        category,
        img: str(i.imageUrl),
        // CRM размеров не отдаёт: показываем в кадре 3:4
        width: 3,
        height: 4,
        title,
        description: title || category,
      },
    ];
  });
  if (photos.length === 0) return null;

  const items = [...photos, ...LOCAL_VIDEOS];
  const used = new Set(items.map((p) => p.category));
  const order = [...labels.values(), ...LOCAL_VIDEOS.map((v) => v.category)];
  const categories = [...new Set(order)].filter((c) => used.has(c));
  return { categories, items, source: 'crm' };
}

/** Портфолио из CRM, обновляется раз в минуту. Если CRM пуста или не отвечает — фото и ролики из src/data/portfolio.ts. */
export async function getPortfolio(): Promise<PortfolioData> {
  'use cache';
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  try {
    const res = await fetch(CRM_PORTFOLIO_URL, { signal: AbortSignal.timeout(5000) });
    if (res.ok) {
      const data = fromCrm(await res.json());
      if (data) return data;
    }
  } catch {
    // CRM недоступна — ниже отдаём запасной набор
  }
  return { categories: [...PORTFOLIO_CATEGORIES], items: PORTFOLIO, source: 'fallback' };
}
