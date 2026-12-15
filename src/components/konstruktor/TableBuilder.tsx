'use client';

import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState, type ReactNode } from 'react';
import { Logo } from '@/components/brand/Logo';
import { useBooking } from '@/components/global/BookingProvider';
import { Button } from '@/components/ui/Button';
import { TABLES, layout, type TableKind } from './geometry';

/* ---------- Справочники ---------- */

const PLACE_ITEMS = [
  { id: 'plate', label: 'Тарелки' },
  { id: 'cutlery', label: 'Приборы' },
  { id: 'glass', label: 'Бокалы' },
  { id: 'napkin', label: 'Салфетки' },
] as const;
const DECOR_ITEMS = [
  { id: 'flowers', label: 'Цветы' },
  { id: 'candles', label: 'Свечи' },
] as const;
type PlaceItem = (typeof PLACE_ITEMS)[number]['id'];
type DecorItem = (typeof DECOR_ITEMS)[number]['id'];
type Item = PlaceItem | DecorItem;

const CLOTHS = [
  { id: 'ivory', label: 'Айвори', color: '#f4ecdd', edge: '#d8c3a0' },
  { id: 'wine', label: 'Бордо', color: '#6b1730', edge: '#3d0b1a' },
  { id: 'emerald', label: 'Изумруд', color: '#1f4d3f', edge: '#0f2c23' },
] as const;
type ClothId = (typeof CLOTHS)[number]['id'];

const EASE = [0.22, 1, 0.36, 1] as const;
const POP = { type: 'spring', stiffness: 420, damping: 22 } as const;
const MOVE = 'left 0.7s cubic-bezier(0.22,1,0.36,1), top 0.7s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)';

function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/* ---------- Главный компонент ---------- */

export default function TableBuilder() {
  const { open } = useBooking();
  const [kind, setKind] = useState<TableKind | null>(null);
  const [guests, setGuests] = useState(0);
  const [items, setItems] = useState<Set<Item>>(() => new Set());
  const [cloth, setCloth] = useState<ClothId>('ivory');
  const [tilt, setTilt] = useState(true);
  // С какого места начинать «волну» появления: при первом выборе стола — с первого стула,
  // при добавлении гостя — только новый стул, без задержки.
  const [seatFrom, setSeatFrom] = useState(0);
  const [itemFrom, setItemFrom] = useState<Partial<Record<Item, number>>>({});

  const spec = kind ? TABLES[kind] : null;
  const plan = useMemo(() => (kind ? layout(kind, guests) : null), [kind, guests]);

  const chooseTable = (k: TableKind) => {
    if (k === kind) return;
    const t = TABLES[k];
    const next = kind === null ? t.start : Math.min(t.max, Math.max(t.min, guests));
    setSeatFrom(kind === null ? 0 : guests);
    setItemFrom(Object.fromEntries([...items].map((i) => [i, kind === null ? 0 : guests])));
    setKind(k);
    setGuests(next);
  };

  const changeGuests = (delta: number) => {
    if (!spec) return;
    const next = Math.min(spec.max, Math.max(spec.min, guests + delta));
    if (next === guests) return;
    setSeatFrom(guests);
    setItemFrom(Object.fromEntries([...items].map((i) => [i, guests])));
    setGuests(next);
  };

  const toggle = (id: Item) => {
    setItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setItemFrom((prev) => ({ ...prev, [id]: 0 }));
  };

  const reset = () => {
    setKind(null);
    setGuests(0);
    setItems(new Set());
    setCloth('ivory');
  };

  const summary = useMemo(() => {
    if (!kind) return 'Стол ещё не выбран';
    const parts = [`${TABLES[kind].label} стол`, `${guests} ${plural(guests, 'гость', 'гостя', 'гостей')}`];
    const chosen = [...PLACE_ITEMS, ...DECOR_ITEMS].filter((i) => items.has(i.id)).map((i) => i.label.toLowerCase());
    if (chosen.length) parts.push(chosen.join(', '));
    parts.push(`скатерть ${CLOTHS.find((c) => c.id === cloth)?.label.toLowerCase()}`);
    return parts.join(' · ');
  }, [kind, guests, items, cloth]);

  const clothSpec = CLOTHS.find((c) => c.id === cloth) ?? CLOTHS[0];

  return (
    <MotionConfig reducedMotion="user">
      <main id="main" className="theme-dark min-h-svh bg-ink pb-16">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 pt-5 lg:px-8 lg:pt-8">
          <Link href="/" aria-label="AYYOM Catering — на главную">
            <Logo priority className="w-28 lg:w-36" />
          </Link>
          <span className="rounded-full border border-line px-3 py-1 text-[0.7rem] uppercase tracking-[0.2em] text-gold/80">
            Черновик
          </span>
        </header>

        <div className="mx-auto max-w-6xl px-5 pt-6 lg:px-8 lg:pt-10">
          <p className="text-[0.75rem] uppercase tracking-[0.28em] text-gold">Конструктор</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,6vw,3.4rem)] leading-[1.05] text-ivory">
            Соберите свой <em className="text-gold">стол</em>
          </h1>
          <p className="mt-3 max-w-xl text-[0.98rem] text-ivory/70">
            Выберите форму стола, число гостей и сервировку — и сразу увидите, как всё будет выглядеть.
          </p>
        </div>

        <div className="mx-auto mt-6 grid max-w-6xl gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10 lg:px-8">
          {/* Сцена: на телефоне прилипает к верху, чтобы при выборе было видно результат. */}
          <div className="sticky top-0 z-20 bg-ink/95 px-5 pb-3 pt-2 backdrop-blur-md lg:top-8 lg:self-start lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <div className="relative mx-auto aspect-square w-[min(100%,52svh)] lg:w-full">
              <Stage
                kind={kind}
                plan={plan}
                items={items}
                cloth={clothSpec}
                tilt={tilt}
                seatFrom={seatFrom}
                itemFrom={itemFrom}
              />
              <button
                type="button"
                onClick={() => setTilt((t) => !t)}
                className="absolute right-3 top-3 z-10 rounded-full border border-line bg-ink/80 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.18em] text-ivory/85 backdrop-blur transition-colors hover:text-gold"
              >
                {tilt ? 'Вид сверху' : 'Вид в 3D'}
              </button>
              <p aria-live="polite" className="absolute bottom-3 left-3 z-10 rounded-full bg-ink/80 px-3 py-1.5 text-[0.75rem] text-ivory/80 backdrop-blur">
                {kind ? `${guests} ${plural(guests, 'гость', 'гостя', 'гостей')}` : 'Выберите стол'}
              </p>
            </div>
          </div>

          <div className="space-y-7 px-5 lg:px-0">
            <Group title="Стол" step={1}>
              <div className="grid grid-cols-3 gap-2.5">
                {(Object.keys(TABLES) as TableKind[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={kind === k}
                    onClick={() => chooseTable(k)}
                    className={`flex flex-col items-center gap-2 rounded-2xl border px-2 py-3.5 text-center transition-colors ${
                      kind === k ? 'border-gold bg-gold/10 text-gold' : 'border-line text-ivory/80 hover:border-gold/60'
                    }`}
                  >
                    <TableIcon kind={k} />
                    <span className="text-[0.9rem] font-medium">{TABLES[k].label}</span>
                    <span className="text-[0.7rem] leading-tight text-ivory/50">{TABLES[k].hint}</span>
                  </button>
                ))}
              </div>
            </Group>

            <Group title="Гости" step={2} disabled={!spec}>
              <div className="flex items-center gap-4">
                <RoundButton label="Убрать гостя" onClick={() => changeGuests(-1)} disabled={!spec || guests <= spec.min}>
                  <Minus size={18} />
                </RoundButton>
                <div className="min-w-[4.5rem] text-center">
                  <motion.span
                    key={guests}
                    initial={{ y: -8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="block font-display text-[2.2rem] leading-none text-ivory"
                  >
                    {spec ? guests : '—'}
                  </motion.span>
                  <span className="text-[0.72rem] text-ivory/50">{spec ? `от ${spec.min} до ${spec.max}` : 'сначала стол'}</span>
                </div>
                <RoundButton label="Добавить гостя" onClick={() => changeGuests(1)} disabled={!spec || guests >= spec.max}>
                  <Plus size={18} />
                </RoundButton>
              </div>
            </Group>

            <Group title="Сервировка" step={3} disabled={!spec}>
              <Chips list={PLACE_ITEMS} items={items} onToggle={toggle} disabled={!spec} />
            </Group>

            <Group title="Декор" step={4} disabled={!spec}>
              <Chips list={DECOR_ITEMS} items={items} onToggle={toggle} disabled={!spec} />
            </Group>

            <Group title="Скатерть" step={5} disabled={!spec}>
              <div className="flex flex-wrap gap-2.5">
                {CLOTHS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={cloth === c.id}
                    disabled={!spec}
                    onClick={() => setCloth(c.id)}
                    className={`flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-[0.88rem] transition-colors disabled:opacity-40 ${
                      cloth === c.id ? 'border-gold text-gold' : 'border-line text-ivory/80 hover:border-gold/60'
                    }`}
                  >
                    <span className="size-6 rounded-full border border-white/20" style={{ background: c.color }} />
                    {c.label}
                  </button>
                ))}
              </div>
            </Group>

            <div className="rounded-3xl border border-line bg-wine p-5">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">Ваш стол</p>
              <p className="mt-2 text-[0.98rem] leading-snug text-ivory/85">{summary}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button disabled={!spec} onClick={() => open()}>
                  Оставить заявку
                </Button>
                <Button variant="ghost" disabled={!spec} onClick={reset} className="px-5">
                  <RotateCcw size={16} /> Заново
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </MotionConfig>
  );
}

/* ---------- Сцена ---------- */

type StageProps = {
  kind: TableKind | null;
  plan: ReturnType<typeof layout> | null;
  items: Set<Item>;
  cloth: (typeof CLOTHS)[number];
  tilt: boolean;
  seatFrom: number;
  itemFrom: Partial<Record<Item, number>>;
};

function Stage({ kind, plan, items, cloth, tilt, seatFrom, itemFrom }: StageProps) {
  const itemDelay = (id: Item, i: number) => Math.max(0, i - (itemFrom[id] ?? 0)) * 0.045 + 0.05;

  return (
    <div className="size-full" style={{ perspective: '1100px' }}>
      <motion.div
        className="relative size-full rounded-[2rem]"
        style={{ containerType: 'size', transformStyle: 'preserve-3d' }}
        initial={false}
        animate={{ rotateX: tilt ? 42 : 0, scale: tilt ? 0.94 : 1, y: tilt ? '-3%' : '0%' }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {/* Пол зала */}
        <div
          className="absolute inset-0 rounded-[2rem] border border-line"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgb(201 164 106 / 0.16), transparent 62%), repeating-linear-gradient(90deg, rgb(255 255 255 / 0.025) 0 1px, transparent 1px 8cqw), repeating-linear-gradient(0deg, rgb(255 255 255 / 0.025) 0 1px, transparent 1px 8cqw), #1a060c',
            boxShadow: '0 3cqw 8cqw rgb(0 0 0 / 0.5)',
          }}
        />

        <AnimatePresence>
          {!kind ? (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center px-8 text-center font-display text-[6cqw] italic text-ivory/40"
            >
              Выберите стол
            </motion.p>
          ) : null}
        </AnimatePresence>

        {plan ? (
          <>
            {/* Стулья — под столом по слою, чтобы край стола их чуть перекрывал. */}
            <AnimatePresence>
              {plan.seats.map((s, i) => (
                <div
                  key={`chair-${i}`}
                  className="absolute"
                  style={{
                    left: `${s.chair.x}%`,
                    top: `${s.chair.y}%`,
                    width: '7.5cqw',
                    height: '7.5cqw',
                    transform: `translate(-50%, -50%) rotate(${s.rotate}deg)`,
                    transition: MOVE,
                  }}
                >
                  <motion.div
                    className="size-full"
                    initial={{ scale: 0, opacity: 0, y: '40%' }}
                    animate={{ scale: 1, opacity: 1, y: '0%' }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ ...POP, delay: Math.max(0, i - seatFrom) * 0.05 + 0.15 }}
                  >
                    <Chair />
                  </motion.div>
                </div>
              ))}
            </AnimatePresence>

            {/* Стол: форма и размер меняются плавно, при первом выборе — «вырастает». */}
            <motion.div
              key="table"
              className="absolute"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              style={{
                left: `${50 - plan.table.w / 2}%`,
                top: `${50 - plan.table.h / 2}%`,
                width: `${plan.table.w}%`,
                height: `${plan.table.h}%`,
                borderRadius: plan.table.radius,
                background: `radial-gradient(ellipse at 40% 35%, rgb(255 255 255 / 0.14), transparent 60%), ${cloth.color}`,
                boxShadow: `0 0.9cqw 0 ${cloth.edge}, 0 3cqw 5cqw rgb(0 0 0 / 0.55)`,
                transition:
                  'left 0.7s cubic-bezier(0.22,1,0.36,1), top 0.7s cubic-bezier(0.22,1,0.36,1), width 0.7s cubic-bezier(0.22,1,0.36,1), height 0.7s cubic-bezier(0.22,1,0.36,1), border-radius 0.7s cubic-bezier(0.22,1,0.36,1), background-color 0.5s, box-shadow 0.5s',
              }}
            >
              <div
                className="absolute inset-[0.8cqw] border border-white/15"
                style={{ borderRadius: plan.table.radius === '50%' ? '50%' : '1cqw', transition: 'border-radius 0.7s' }}
              />
            </motion.div>

            {/* Сервировка у каждого гостя */}
            <AnimatePresence>
              {plan.seats.map((s, i) => (
                <div
                  key={`place-${i}`}
                  className="pointer-events-none absolute"
                  style={{
                    left: `${s.place.x}%`,
                    top: `${s.place.y}%`,
                    width: '11cqw',
                    height: '11cqw',
                    transform: `translate(-50%, -50%) rotate(${s.rotate}deg) scale(${plan.placeScale})`,
                    transition: MOVE,
                  }}
                >
                  <AnimatePresence>
                    {items.has('cutlery') ? (
                      <Pop key="cutlery" delay={itemDelay('cutlery', i)} className="absolute inset-0">
                        <Cutlery />
                      </Pop>
                    ) : null}
                    {items.has('plate') ? (
                      <Pop key="plate" delay={itemDelay('plate', i)} drop className="absolute left-[22%] top-[30%] size-[56%]">
                        <Plate />
                      </Pop>
                    ) : null}
                    {items.has('napkin') ? (
                      <Pop key="napkin" delay={itemDelay('napkin', i)} drop className="absolute left-[34%] top-[42%] size-[32%]">
                        <Napkin />
                      </Pop>
                    ) : null}
                    {items.has('glass') ? (
                      <Pop key="glass" delay={itemDelay('glass', i)} drop className="absolute left-[70%] top-[2%] size-[26%]">
                        <Glass />
                      </Pop>
                    ) : null}
                  </AnimatePresence>
                </div>
              ))}
            </AnimatePresence>

            {/* Центр стола */}
            <AnimatePresence>
              {plan.center.map((c, i) => (
                <div
                  key={`center-${i}`}
                  className="pointer-events-none absolute"
                  style={{
                    left: `${c.x}%`,
                    top: `${c.y}%`,
                    width: '11cqw',
                    height: '11cqw',
                    transform: 'translate(-50%, -50%)',
                    transition: MOVE,
                  }}
                >
                  <AnimatePresence>
                    {items.has('flowers') ? (
                      <Pop key="flowers" delay={itemDelay('flowers', i) + 0.05} drop className="absolute inset-[10%]">
                        <Flowers />
                      </Pop>
                    ) : null}
                    {items.has('candles') ? (
                      <Pop key="candles" delay={itemDelay('candles', i) + 0.1} drop className="absolute inset-0">
                        <Candles withFlowers={items.has('flowers')} />
                      </Pop>
                    ) : null}
                  </AnimatePresence>
                </div>
              ))}
            </AnimatePresence>
          </>
        ) : null}
      </motion.div>
    </div>
  );
}

function Pop({ children, delay, drop, className }: { children: ReactNode; delay: number; drop?: boolean; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ scale: drop ? 1.5 : 0, opacity: 0, y: drop ? '-35%' : '0%' }}
      animate={{ scale: 1, opacity: 1, y: '0%' }}
      exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.2 } }}
      transition={{ ...POP, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Предметы (вид сверху; гость сидит снизу) ---------- */

function Chair() {
  return (
    <svg viewBox="0 0 40 40" className="size-full overflow-visible drop-shadow-[0_0.4cqw_0.5cqw_rgba(0,0,0,0.5)]">
      <rect x="6" y="5" width="28" height="26" rx="7" fill="#c9a46a" />
      <rect x="9" y="8" width="22" height="20" rx="5" fill="#6b1730" />
      <rect x="11" y="10" width="18" height="6" rx="3" fill="#8c2a48" opacity="0.7" />
      <rect x="4" y="29" width="32" height="7" rx="3.5" fill="#e3c99a" />
    </svg>
  );
}

function Plate() {
  return (
    <svg viewBox="0 0 40 40" className="size-full overflow-visible drop-shadow-[0_0.3cqw_0.4cqw_rgba(0,0,0,0.35)]">
      <circle cx="20" cy="20" r="19" fill="#fbf6ec" />
      <circle cx="20" cy="20" r="18" fill="none" stroke="#c9a46a" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="12" fill="#f1e7d6" />
      <circle cx="20" cy="20" r="12" fill="none" stroke="#e2d3b8" strokeWidth="0.8" />
    </svg>
  );
}

function Napkin() {
  return (
    <svg viewBox="0 0 30 30" className="size-full overflow-visible">
      <path d="M15 3 L27 25 L3 25 Z" fill="#8c2a48" />
      <path d="M15 3 L15 25" stroke="#6b1730" strokeWidth="1.2" />
      <path d="M15 3 L27 25 L3 25 Z" fill="none" stroke="#c9a46a" strokeWidth="0.8" />
    </svg>
  );
}

function Cutlery() {
  // Вилка слева от тарелки, нож справа.
  return (
    <svg viewBox="0 0 100 100" className="size-full overflow-visible">
      <g fill="#d9d4cb" stroke="#9b958a" strokeWidth="0.6">
        <rect x="12" y="44" width="3.4" height="42" rx="1.7" />
        <path d="M8.5 30 h10.4 v14 a5.2 5.2 0 0 1 -10.4 0 Z" />
        <rect x="84" y="34" width="4.4" height="52" rx="2.2" />
        <path d="M84 34 q6 6 4.4 22 h-4.4 Z" />
      </g>
    </svg>
  );
}

function Glass() {
  return (
    <svg viewBox="0 0 30 30" className="size-full overflow-visible">
      <circle cx="15" cy="15" r="13" fill="rgb(255 255 255 / 0.22)" stroke="rgb(255 255 255 / 0.75)" strokeWidth="1.4" />
      <circle cx="15" cy="15" r="7" fill="rgb(140 42 72 / 0.55)" />
      <path d="M8 10 a9 9 0 0 1 6 -4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Flowers() {
  const petals = [
    [50, 50, 14, '#efe3d0'],
    [30, 38, 11, '#e3c99a'],
    [70, 36, 11, '#f4d6dc'],
    [34, 68, 11, '#f4d6dc'],
    [68, 66, 11, '#e3c99a'],
    [50, 24, 9, '#c96b86'],
    [50, 78, 9, '#c96b86'],
  ] as const;
  return (
    <svg viewBox="0 0 100 100" className="size-full overflow-visible drop-shadow-[0_0.4cqw_0.5cqw_rgba(0,0,0,0.45)]">
      {[20, 80].map((x) => (
        <ellipse key={x} cx={x} cy="50" rx="12" ry="6" fill="#3f6b4f" transform={`rotate(${x === 20 ? -25 : 25} ${x} 50)`} />
      ))}
      {[30, 70].map((y) => (
        <ellipse key={y} cx="50" cy={y === 30 ? 12 : 88} rx="6" ry="11" fill="#4f7d5d" />
      ))}
      {petals.map(([x, y, r, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={c} />
          <circle cx={x} cy={y} r={r * 0.35} fill="#c9a46a" opacity="0.8" />
        </g>
      ))}
    </svg>
  );
}

function Candles({ withFlowers }: { withFlowers: boolean }) {
  const spots = withFlowers
    ? [
        [8, 50],
        [92, 50],
      ]
    : [
        [36, 50],
        [64, 50],
        [50, 30],
      ];
  return (
    <svg viewBox="0 0 100 100" className="size-full overflow-visible">
      {spots.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="13" fill="rgb(255 200 120 / 0.18)" className="candle-glow" />
          <circle cx={x} cy={y} r="6.5" fill="#fbf6ec" stroke="#c9a46a" strokeWidth="1" />
          <circle cx={x} cy={y} r="2.4" fill="#ffcf7a" className="candle-flame" />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Элементы управления ---------- */

function Group({ title, step, disabled, children }: { title: string; step: number; disabled?: boolean; children: ReactNode }) {
  return (
    <section className={`transition-opacity duration-300 ${disabled ? 'opacity-45' : ''}`}>
      <h2 className="mb-3 flex items-baseline gap-2.5 text-[0.78rem] uppercase tracking-[0.24em] text-ivory/60">
        <span className="font-display text-[1rem] normal-case tracking-normal text-gold">0{step}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function RoundButton({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-12 place-items-center rounded-full border border-gold/50 text-gold transition-colors hover:bg-gold/10 active:scale-95 disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function Chips({
  list,
  items,
  onToggle,
  disabled,
}: {
  list: readonly { id: Item; label: string }[];
  items: Set<Item>;
  onToggle: (id: Item) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {list.map((it) => {
        const on = items.has(it.id);
        return (
          <button
            key={it.id}
            type="button"
            aria-pressed={on}
            disabled={disabled}
            onClick={() => onToggle(it.id)}
            className={`rounded-full border px-4 py-2 text-[0.9rem] transition-colors disabled:opacity-40 ${
              on ? 'border-gold bg-gold text-ink' : 'border-line text-ivory/85 hover:border-gold/60'
            }`}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

function TableIcon({ kind }: { kind: TableKind }) {
  return (
    <svg viewBox="0 0 48 32" className="h-8 w-12" aria-hidden="true">
      <g fill="currentColor" opacity="0.35">
        {kind === 'round' &&
          [0, 60, 120, 180, 240, 300].map((a) => {
            const r = (a * Math.PI) / 180;
            return <circle key={a} cx={24 + 14 * Math.cos(r)} cy={16 + 13 * Math.sin(r)} r="2.6" />;
          })}
        {kind === 'banquet' &&
          [8, 18, 28, 38].flatMap((x) => [<circle key={`t${x}`} cx={x + 1} cy="4" r="2.6" />, <circle key={`b${x}`} cx={x + 1} cy="28" r="2.6" />])}
        {kind === 'square' &&
          [
            [24, 3],
            [24, 29],
            [11, 16],
            [37, 16],
          ].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" />)}
      </g>
      {kind === 'round' && <circle cx="24" cy="16" r="9" fill="currentColor" />}
      {kind === 'banquet' && <rect x="4" y="9" width="40" height="14" rx="2" fill="currentColor" />}
      {kind === 'square' && <rect x="15" y="7" width="18" height="18" rx="2" fill="currentColor" />}
    </svg>
  );
}
