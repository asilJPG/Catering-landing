'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Calendar from '@/components/ui/Calendar';
import { OCCASIONS, OCCASION_FORMAT, type BookingPayload } from '@/data/booking';
import { useClientValue, usePrefersReducedMotion } from '@/lib/hooks';
import { useBooking } from './BookingProvider';

const STEPS = ['Повод', 'Дата и гости', 'Меню', 'Контакты'] as const;
const COMMENT_MAX = 1000; // столько принимает CRM

type Picked = { name: string; qty: number };

export type BookingMenu = {
  sections: { id: string; title: string; items: { id: string; name: string; note?: string; formats?: string[] }[] }[];
  formats: { id: string; label: string }[];
};

type Form = Required<Pick<BookingPayload, 'occasion' | 'date' | 'guests' | 'name' | 'phone' | 'comment'>> & {
  website: string;
};
type Errors = Partial<Record<keyof Form, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'error';

function toIso(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function validate(step: number, f: Form, minDate: string): Errors {
  const e: Errors = {};
  if (step === 0 && !f.occasion) e.occasion = 'Выберите повод';
  if (step === 1) {
    if (!f.date) e.date = 'Выберите дату';
    else if (minDate && f.date < minDate) e.date = 'Эта дата уже прошла';
    if (!Number.isFinite(f.guests) || f.guests < 1) e.guests = 'Укажите число гостей';
  }
  if (step === 3) {
    if (f.name.trim().length < 2) e.name = 'Укажите имя';
    if (f.phone.replace(/\D/g, '').length < 9) e.phone = 'Укажите телефон';
  }
  return e;
}

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export default function BookingDrawer({ menu }: { menu: BookingMenu }) {
  const { isOpen, close, preset } = useBooking();
  const reduced = usePrefersReducedMotion();

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="booking"
          className="theme-dark fixed inset-0 z-[95]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.3 }}
        >
          <button
            type="button"
            aria-label="Закрыть форму"
            className="absolute inset-0 h-full w-full cursor-default bg-ink/70 backdrop-blur-sm"
            onClick={close}
          />
          <DrawerPanel key={preset.occasion ?? 'none'} menu={menu} initialOccasion={preset.occasion ?? ''} onClose={close} reduced={reduced} />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function DrawerPanel({
  menu,
  initialOccasion,
  onClose,
  reduced,
}: {
  menu: BookingMenu;
  initialOccasion: string;
  onClose: () => void;
  reduced: boolean;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  // Если формат выбран заранее (карточка «Банкет», «Фуршет» и т.д.), первый шаг пропускаем.
  const [step, setStep] = useState(initialOccasion ? 1 : 0);
  const [showErrors, setShowErrors] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [picked, setPicked] = useState<Picked[]>([]); // выбранные блюда с количеством, по порядку выбора
  const [dishTab, setDishTab] = useState('');
  const [form, setForm] = useState<Form>({
    occasion: initialOccasion,
    date: '',
    guests: 50,
    name: '',
    phone: '',
    comment: '',
    website: '',
  });

  // «Завтра» считаем только в браузере: на сервере дата зависит от времени сборки.
  const minDate = useClientValue(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toIso(d);
  }) ?? '';

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));
  const errors = validate(step, form, minDate);
  const err = (key: keyof Form) => (showErrors ? errors[key] : undefined);

  // Блокируем прокрутку страницы и возвращаем фокус туда, откуда пришли.
  useEffect(() => {
    const html = document.documentElement;
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    panelRef.current?.focus();
    return () => {
      html.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== 'Tab' || !panelRef.current) return;
    const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (n) => n.offsetParent !== null
    );
    if (nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const next = () => {
    if (Object.keys(errors).length > 0) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setStep((s) => s + 1);
  };

  const submit = async () => {
    if (Object.keys(errors).length > 0) {
      setShowErrors(true);
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, comment: withMenu(form.comment, picked) } satisfies BookingPayload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      setStatus(res.ok && data.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const slide = reduced ? { duration: 0 } : { type: 'tween' as const, ease: [0.22, 1, 0.36, 1] as const, duration: 0.5 };

  return (
    <>
      {status !== 'sent' ? <StepHint step={step} reduced={reduced} /> : null}
    <motion.aside
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className="absolute inset-y-0 right-0 flex w-full flex-col overflow-hidden border-l border-line bg-wine text-ivory outline-none sm:w-[max(30rem,40vw)]"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={slide}
    >
      <header className="flex items-start justify-between gap-6 px-6 pb-5 pt-7 sm:px-9">
        <div>
          <p className="text-[0.9rem] uppercase tracking-[0.3em] text-gold">
            {status === 'sent' ? 'Заявка отправлена' : `Шаг ${step + 1} из ${STEPS.length}`}
          </p>
          <h2 id={titleId} className="mt-2 font-display text-3xl leading-tight">
            {status === 'sent' ? 'Спасибо!' : STEPS[step]}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-gold transition-colors hover:bg-gold/10"
        >
          <X className="size-5" />
        </button>
      </header>

      {status !== 'sent' ? (
        <div className="flex gap-2 px-6 sm:px-9" aria-hidden="true">
          {STEPS.map((label, i) => (
            <span key={label} className="h-[2px] flex-1 overflow-hidden rounded bg-gold/20">
              <span
                className="block h-full origin-left bg-gold transition-transform duration-500"
                style={{ transform: `scaleX(${i <= step ? 1 : 0})` }}
              />
            </span>
          ))}
        </div>
      ) : null}

      <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-8 sm:px-9">
        {status === 'sent' ? (
          <div className="flex flex-col items-start gap-6">
            <span className="grid size-14 place-items-center rounded-full bg-gold text-ink">
              <Check className="size-7" />
            </span>
            <p className="text-lg leading-relaxed text-ivory/80">
              {form.name.trim().split(' ')[0]}, мы получили заявку: {form.occasion.toLowerCase()},{' '}
              {form.guests} гостей{picked.length ? `, выбрано блюд: ${picked.length}` : ''}. Свяжемся по номеру {form.phone}, уточним детали и пришлём смету.
            </p>
            <Button onClick={onClose}>Закрыть</Button>
          </div>
        ) : (
          <>
            {step > 0 && form.occasion ? (
              <p className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-[1rem] text-ivory">
                <span>
                  Формат: <span className="font-medium text-gold">{form.occasion}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setShowErrors(false);
                    setStep(0);
                  }}
                  className="text-[0.9rem] text-ivory/70 underline underline-offset-4 hover:text-gold"
                >
                  Изменить
                </button>
              </p>
            ) : null}

            {step === 0 ? (
              <div role="radiogroup" aria-label="Повод" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {OCCASIONS.map((o) => {
                  const active = form.occasion === o;
                  return (
                    <button
                      key={o}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => set('occasion', o)}
                      className={`rounded-2xl border px-5 py-4 text-left text-[0.95rem] transition-colors ${
                        active
                          ? 'border-gold bg-gold/10 text-gold'
                          : 'border-line text-ivory/80 hover:border-gold/60'
                      }`}
                    >
                      {o}
                    </button>
                  );
                })}
                {err('occasion') ? <FieldError className="sm:col-span-2">{err('occasion')}</FieldError> : null}
              </div>
            ) : null}

            {step === 1 ? (
              <div className="flex flex-col gap-8">
                <Field label="Дата события" htmlFor="b-date" error={err('date')}>
                  <Calendar
                    value={form.date}
                    min={minDate}
                    onChange={(v) => set('date', v)}
                    invalid={Boolean(err('date'))}
                  />
                </Field>

                <Field label={`Гостей: ${form.guests}`} htmlFor="b-guests" error={err('guests')}>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      aria-label="Меньше гостей"
                      onClick={() => set('guests', Math.max(1, form.guests - 5))}
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
                    >
                      <Minus className="size-4" />
                    </button>
                    <input
                      id="b-guests"
                      type="range"
                      min={5}
                      max={500}
                      step={5}
                      value={Math.min(500, Math.max(5, form.guests))}
                      onChange={(e) => set('guests', Number(e.target.value))}
                      className="range flex-1"
                    />
                    <button
                      type="button"
                      aria-label="Больше гостей"
                      onClick={() => set('guests', Math.min(2000, form.guests + 5))}
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                </Field>
              </div>
            ) : null}

            {step === 2 ? (
              <MenuStep
                menu={menu}
                occasion={form.occasion}
                picked={picked}
                tab={dishTab}
                setTab={setDishTab}
                setQty={(name, qty) =>
                  setPicked((p) => {
                    const next = qty <= 0 ? p.filter((x) => x.name !== name) : p.some((x) => x.name === name) ? p.map((x) => (x.name === name ? { name, qty } : x)) : [...p, { name, qty }];
                    // CRM принимает до 1000 знаков: сверх лимита выбор не растёт
                    return qty > 0 && withMenu(form.comment, next).length > COMMENT_MAX ? p : next;
                  })
                }
              />
            ) : null}

            {step === 3 ? (
              <div className="flex flex-col gap-6">
                <Field label="Имя" htmlFor="b-name" error={err('name')}>
                  <input
                    id="b-name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    className="input"
                    placeholder="Как к вам обращаться"
                    aria-invalid={Boolean(err('name'))}
                  />
                </Field>
                <Field label="Телефон" htmlFor="b-phone" error={err('phone')}>
                  <input
                    id="b-phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    className="input"
                    placeholder="+998 90 000 00 00"
                    aria-invalid={Boolean(err('phone'))}
                  />
                </Field>
                <Field label="Пожелания" htmlFor="b-comment" optional>
                  <textarea
                    id="b-comment"
                    rows={3}
                    value={form.comment}
                    onChange={(e) => set('comment', e.target.value)}
                    className="input resize-none"
                    placeholder="Площадка, время, меню, ограничения"
                  />
                </Field>
                {/* Ловушка для ботов: скрыта от людей и скринридеров. */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label>
                    Сайт
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => set('website', e.target.value)}
                    />
                  </label>
                </div>
                {status === 'error' ? (
                  <p role="alert" className="rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-[0.95rem] text-red-200">
                    Не получилось отправить заявку. Проверьте интернет и попробуйте ещё раз.
                  </p>
                ) : null}
              </div>
            ) : null}
          </>
        )}
      </div>

      {status !== 'sent' ? (
        <footer className="flex items-center justify-between gap-4 border-t border-line px-6 py-5 sm:px-9">
          <Button
            variant="ghost"
            onClick={() => {
              setShowErrors(false);
              setStep((s) => Math.max(0, s - 1));
            }}
            className={step === 0 ? 'invisible' : ''}
            aria-hidden={step === 0}
            tabIndex={step === 0 ? -1 : 0}
          >
            Назад
          </Button>
          {step < STEPS.length - 1 ? (
            <Button onClick={next}>{step === 2 && picked.length === 0 ? 'Пропустить' : 'Далее'}</Button>
          ) : (
            <Button onClick={submit} disabled={status === 'sending'}>
              {status === 'sending' ? 'Отправляем…' : status === 'error' ? 'Повторить' : 'Отправить'}
            </Button>
          )}
        </footer>
      ) : null}
    </motion.aside>
    </>
  );
}

const HINTS = [
  { title: 'Здесь нужно выбрать повод', text: 'Свадьба, банкет, фуршет — от этого зависят подача и меню.' },
  { title: 'Укажите дату и число гостей', text: 'Примерная дата подойдёт, точное время уточним при связи.' },
  { title: 'Меню — по желанию', text: 'Отметьте блюда и количество или нажмите «Пропустить»: подберём вместе.' },
  { title: 'Оставьте, как с вами связаться', text: 'Имя и телефон: перезвоним и обсудим детали события.' },
] as const;

/** Подсказка на размытом фоне слева от окна: стрелка к текущему шагу. На каждом шаге сменяется новой. */
function StepHint({ step, reduced }: { step: number; reduced: boolean }) {
  const hint = HINTS[step];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[calc(max(30rem,40vw)+2rem)] top-40 z-10 hidden w-[min(32rem,calc(60vw-6rem))] sm:block"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          className="text-right"
          initial={reduced ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display text-[clamp(2rem,3.3vw,3.4rem)] leading-tight text-ivory">{hint.title}</p>
          <p className="ml-auto mt-3 max-w-[28rem] text-[clamp(1.15rem,1.5vw,1.45rem)] leading-relaxed text-ivory/80">{hint.text}</p>
          <svg viewBox="0 0 160 70" className="ml-auto mt-4 h-[7rem] w-60 text-gold" fill="none">
            <motion.path
              d="M6 62 C 36 64 62 60 78 48 C 96 34 92 8 74 10 C 56 12 56 40 80 42 C 104 44 126 34 142 14"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={reduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.45, ease: 'easeOut' }}
            />
            <motion.path
              d="M125 20 L142 14 L138 32"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduced ? 0 : 0.2, delay: reduced ? 0 : 1.05 }}
            />
          </svg>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={htmlFor} className="text-[0.9rem] uppercase tracking-[0.22em] text-ivory/78">
        {label}
        {optional ? <span className="ml-2 normal-case tracking-normal text-ivory/60">необязательно</span> : null}
      </label>
      {children}
      {error ? <FieldError>{error}</FieldError> : null}
    </div>
  );
}

function FieldError({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p role="alert" className={`text-[0.95rem] text-red-300 ${className}`}>
      {children}
    </p>
  );
}

/** Пожелания клиента + выбранные блюда одной строкой (CRM принимает до 1000 знаков). */
function withMenu(comment: string, picked: Picked[]): string {
  const base = comment.trim();
  if (picked.length === 0) return base;
  return `${base ? `${base}\n` : ''}Меню: ${picked.map((x) => `${x.name} × ${x.qty}`).join('; ')}`;
}

/** Необязательный шаг: блюда, подходящие под выбранный повод. Можно ничего не выбирать. */
function MenuStep({
  menu,
  occasion,
  picked,
  tab,
  setTab,
  setQty,
}: {
  menu: BookingMenu;
  occasion: string;
  picked: Picked[];
  tab: string;
  setTab: (id: string) => void;
  setQty: (name: string, qty: number) => void;
}) {
  const formatId = OCCASION_FORMAT[occasion] ?? null;
  const formatLabel = menu.formats.find((f) => f.id === formatId)?.label;
  const sections = menu.sections
    .map((s) => ({ ...s, items: s.items.filter((i) => !formatId || !i.formats || i.formats.includes(formatId)) }))
    .filter((s) => s.items.length > 0);
  const active = sections.find((s) => s.id === tab) ?? sections[0];

  if (!active) {
    return <p className="text-[1.05rem] leading-relaxed text-ivory/80">Меню подберём вместе по телефону — этот шаг можно пропустить.</p>;
  }

  return (
    <div className="flex flex-col gap-5">
      <p className="text-[1rem] leading-relaxed text-ivory/80">
        Хотите — выберите блюда и количество{formatLabel ? ` (формат «${formatLabel}»)` : ''}. Если пока не решили, нажмите «Пропустить»: меню подберём вместе.
      </p>

      <div role="tablist" aria-label="Разделы меню" className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:-mx-9 sm:px-9 [scrollbar-width:none]">
        {sections.map((s) => {
          const on = s.id === active.id;
          const count = s.items.filter((i) => picked.some((x) => x.name === i.name)).length;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(s.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[0.9rem] transition-colors ${
                on ? 'border-gold bg-gold/10 text-gold' : 'border-line text-ivory/80 hover:border-gold/60'
              }`}
            >
              {s.title}
              {count ? <span className="ml-1.5 text-gold">· {count}</span> : null}
            </button>
          );
        })}
      </div>

      <ul className="flex flex-col gap-2">
        {active.items.map((item) => {
          const qty = picked.find((x) => x.name === item.name)?.qty ?? 0;
          const on = qty > 0;
          return (
            <li
              key={item.id}
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${
                on ? 'border-gold bg-gold/10' : 'border-line hover:border-gold/60'
              }`}
            >
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setQty(item.name, on ? 0 : 1)}
                className="min-w-0 flex-1 text-left"
              >
                <span className={`block text-[1rem] leading-snug ${on ? 'text-gold' : 'text-ivory'}`}>{item.name}</span>
                {item.note ? <span className="mt-0.5 block text-[0.88rem] leading-snug text-ivory/70">{item.note}</span> : null}
              </button>
              {on ? (
                <div className="flex shrink-0 items-center gap-2" role="group" aria-label={`Количество: ${item.name}`}>
                  <button
                    type="button"
                    aria-label="Меньше"
                    onClick={() => setQty(item.name, qty - 1)}
                    className="grid size-8 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="w-7 text-center tabular-nums text-ivory" aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    aria-label="Больше"
                    onClick={() => setQty(item.name, Math.min(99, qty + 1))}
                    className="grid size-8 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  aria-label={`Добавить: ${item.name}`}
                  onClick={() => setQty(item.name, 1)}
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-gold hover:bg-gold/10"
                >
                  <Plus className="size-3.5" />
                </button>
              )}
            </li>
          );
        })}
      </ul>

      {picked.length > 0 ? (
        <p className="text-[0.9rem] text-ivory/70">
          Выбрано позиций: {picked.length}.{' '}
          <button type="button" onClick={() => picked.forEach((x) => setQty(x.name, 0))} className="text-gold underline underline-offset-4">
            Очистить
          </button>
        </p>
      ) : null}
    </div>
  );
}
