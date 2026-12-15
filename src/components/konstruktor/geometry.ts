// Геометрия стола для конструктора. Всё в процентах от квадратной сцены (0..100),
// центр стола — точка (50, 50). Поворот места: 0° — гость сидит снизу и смотрит вверх, на стол.

export type TableKind = 'round' | 'banquet' | 'square';

export const TABLES: Record<TableKind, { label: string; hint: string; min: number; max: number; start: number }> = {
  round: { label: 'Круглый', hint: 'для банкета и свадьбы', min: 2, max: 14, start: 8 },
  banquet: { label: 'Банкетный', hint: 'длинный, «императорский»', min: 4, max: 16, start: 10 },
  square: { label: 'Квадратный', hint: 'для небольшой компании', min: 4, max: 8, start: 4 },
};

export type Seat = {
  /** Центр стула. */
  chair: { x: number; y: number };
  /** Центр сервировки на столе. */
  place: { x: number; y: number };
  rotate: number;
};

export type Layout = {
  table: { w: number; h: number; radius: string };
  seats: Seat[];
  /** Где ставить центральный декор (цветы, свечи). */
  center: { x: number; y: number }[];
  /** Масштаб сервировки: на тесном столе тарелки чуть меньше, чтобы не налезали друг на друга. */
  placeScale: number;
};

const C = 50;
const CHAIR_GAP = 6.5; // от края стола до центра стула
const PLACE_IN = 6; // от края стола до центра тарелки

function round(n: number): Layout {
  const d = Math.max(38, n * 3.3);
  const r = d / 2;
  const seats = Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const deg = (a * 180) / Math.PI;
    return {
      chair: { x: C + (r + CHAIR_GAP) * Math.cos(a), y: C + (r + CHAIR_GAP) * Math.sin(a) },
      place: { x: C + (r - PLACE_IN) * Math.cos(a), y: C + (r - PLACE_IN) * Math.sin(a) },
      rotate: deg - 90,
    };
  });
  const gap = (2 * Math.PI * (r - PLACE_IN)) / n;
  return { table: { w: d, h: d, radius: '50%' }, seats, center: [{ x: C, y: C }], placeScale: Math.min(1, Math.max(0.6, gap / 10)) };
}

function banquet(n: number): Layout {
  const step = 10;
  const top = Math.ceil(n / 2);
  const bottom = n - top;
  const w = top * step + 4;
  const h = 30;
  const row = (k: number, i: number) => C + (i - (k - 1) / 2) * step;
  const seats: Seat[] = [];
  // Чередуем стороны: гость 1 сверху, гость 2 снизу и т. д. — новый гость садится туда, где свободнее.
  for (let i = 0; i < n; i++) {
    const side = i % 2 === 0 ? 'top' : 'bottom';
    const idx = Math.floor(i / 2);
    const k = side === 'top' ? top : bottom;
    const x = row(k, idx);
    seats.push(
      side === 'top'
        ? { chair: { x, y: C - h / 2 - CHAIR_GAP }, place: { x, y: C - h / 2 + PLACE_IN }, rotate: 180 }
        : { chair: { x, y: C + h / 2 + CHAIR_GAP }, place: { x, y: C + h / 2 - PLACE_IN }, rotate: 0 }
    );
  }
  const lamps = Math.max(1, Math.round(top / 2));
  const span = w - 16;
  const center = Array.from({ length: lamps }, (_, i) => ({ x: lamps === 1 ? C : C + (i / (lamps - 1) - 0.5) * span, y: C }));
  return { table: { w, h, radius: '1.6cqw' }, seats, center, placeScale: 1 };
}

function square(n: number): Layout {
  const sides = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) sides[i % 4]++;
  const step = 12;
  const s = Math.max(38, Math.max(...sides) * step + 12);
  const half = s / 2;
  const seats: Seat[] = [];
  // Стороны по кругу: верх, право, низ, лево.
  for (let i = 0; i < n; i++) {
    const side = i % 4;
    const k = sides[side];
    const o = (Math.floor(i / 4) - (k - 1) / 2) * step;
    if (side === 0) seats.push({ chair: { x: C + o, y: C - half - CHAIR_GAP }, place: { x: C + o, y: C - half + PLACE_IN }, rotate: 180 });
    if (side === 1) seats.push({ chair: { x: C + half + CHAIR_GAP, y: C + o }, place: { x: C + half - PLACE_IN, y: C + o }, rotate: -90 });
    if (side === 2) seats.push({ chair: { x: C - o, y: C + half + CHAIR_GAP }, place: { x: C - o, y: C + half - PLACE_IN }, rotate: 0 });
    if (side === 3) seats.push({ chair: { x: C - half - CHAIR_GAP, y: C - o }, place: { x: C - half + PLACE_IN, y: C - o }, rotate: 90 });
  }
  return { table: { w: s, h: s, radius: '1.6cqw' }, seats, center: [{ x: C, y: C }], placeScale: n > 4 ? 0.85 : 1 };
}

export function layout(kind: TableKind, n: number): Layout {
  if (kind === 'round') return round(n);
  if (kind === 'banquet') return banquet(n);
  return square(n);
}
