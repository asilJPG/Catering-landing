'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const MONTHS = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];
const MONTHS_GEN = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];
const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const pad = (n: number) => String(n).padStart(2, '0');
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;

/** Месяц сеткой: выбирается один день, прошедшие дни недоступны. Значения — строки YYYY-MM-DD. */
export default function Calendar({
  value,
  min,
  onChange,
  invalid,
}: {
  value: string;
  min: string;
  onChange: (value: string) => void;
  invalid?: boolean;
}) {
  const anchor = (value || min || '2026-01-01').split('-').map(Number);
  const [view, setView] = useState<{ y: number; m: number }>({ y: anchor[0], m: anchor[1] - 1 });

  const minParts = (min || '0000-01-01').split('-').map(Number);
  const canGoBack = view.y > minParts[0] || (view.y === minParts[0] && view.m > minParts[1] - 1);

  const shift = (delta: number) =>
    setView(({ y, m }) => {
      const total = y * 12 + m + delta;
      return { y: Math.floor(total / 12), m: total % 12 };
    });

  const firstWeekday = (new Date(view.y, view.m, 1).getDay() + 6) % 7; // Пн = 0
  const daysInMonth = new Date(view.y, view.m + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div
      className={`rounded-3xl border p-4 sm:p-5 ${invalid ? 'border-red-400' : 'border-line'}`}
      role="group"
      aria-label="Выбор даты"
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => shift(-1)}
          disabled={!canGoBack}
          aria-label="Предыдущий месяц"
          className="grid size-9 place-items-center rounded-full text-gold transition-colors hover:bg-gold/10 disabled:opacity-25 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="size-5" />
        </button>
        <p className="font-display text-lg text-ivory" aria-live="polite">
          {MONTHS[view.m]} {view.y}
        </p>
        <button
          type="button"
          onClick={() => shift(1)}
          aria-label="Следующий месяц"
          className="grid size-9 place-items-center rounded-full text-gold transition-colors hover:bg-gold/10"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[0.9rem] uppercase tracking-[0.12em] text-ivory/60">
        {WEEKDAYS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <span key={`e${i}`} />;
          const date = iso(view.y, view.m, day);
          const disabled = Boolean(min) && date < min;
          const selected = date === value;
          return (
            <button
              key={date}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              aria-label={`${day} ${MONTHS_GEN[view.m]} ${view.y}`}
              onClick={() => onChange(date)}
              className={`aspect-square rounded-full text-[0.95rem] tabular-nums transition-colors ${
                selected
                  ? 'bg-gold font-medium text-ink'
                  : disabled
                    ? 'text-ivory/35'
                    : 'text-ivory/85 hover:bg-gold/15 hover:text-gold'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
