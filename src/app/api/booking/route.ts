import { NextResponse } from 'next/server';
import type { BookingPayload } from '@/data/booking';

// Заявка уходит в CRM (Convex) и, если настроен бот, уведомлением в Telegram.
// Переменные окружения — см. .env.example. Достаточно одного из каналов.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // простой ограничитель на одном инстансе

function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function parse(body: unknown): { data?: BookingPayload; error?: string; bot?: boolean } {
  if (typeof body !== 'object' || body === null) return { error: 'bad_request' };
  const b = body as Record<string, unknown>;

  if (clean(b.website, 200)) return { bot: true }; // ловушка для ботов

  const guests = Number(b.guests);
  const data: BookingPayload = {
    occasion: clean(b.occasion, 80),
    date: clean(b.date, 10),
    guests: Math.round(guests),
    name: clean(b.name, 80),
    phone: clean(b.phone, 40),
    comment: clean(b.comment, 1000),
  };

  if (!data.occasion) return { error: 'occasion' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return { error: 'date' };
  if (!Number.isFinite(guests) || data.guests < 1 || data.guests > 5000) return { error: 'guests' };
  if (data.name.length < 2) return { error: 'name' };
  if (data.phone.replace(/\D/g, '').length < 9) return { error: 'phone' };
  return { data };
}

function toMessage(d: BookingPayload): string {
  const lines = [
    '<b>Новая заявка AYYOM</b>',
    `Повод: ${escapeHtml(d.occasion)}`,
    `Дата: ${escapeHtml(d.date)}`,
    `Гостей: ${d.guests}`,
    `Имя: ${escapeHtml(d.name)}`,
    `Телефон: ${escapeHtml(d.phone)}`,
  ];
  if (d.comment) lines.push(`Пожелания: ${escapeHtml(d.comment)}`);
  return lines.join('\n');
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (tooMany(ip)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 });
  }

  const parsed = parse(body);
  if (parsed.bot) return NextResponse.json({ ok: true }); // боту не сообщаем, что он пойман
  if (!parsed.data) return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });

  const results = await Promise.all([sendToCrm(parsed.data), sendToTelegram(parsed.data)]);
  const configured = results.filter((r) => r !== 'off');

  if (configured.length === 0) {
    // Ни CRM, ни бот не настроены: в разработке печатаем заявку, на продакшене честно отвечаем ошибкой.
    if (process.env.NODE_ENV !== 'production') {
      console.info('[booking] CRM и Telegram не настроены. Заявка:\n' + toMessage(parsed.data));
      return NextResponse.json({ ok: true, delivered: false });
    }
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }
  if (!configured.includes('ok')) {
    return NextResponse.json({ ok: false, error: 'delivery' }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}

type Delivery = 'ok' | 'failed' | 'off';

// Боевой адрес CRM: так хватает одного секрета. Переопределяется переменной CRM_ORDERS_URL.
const CRM_DEFAULT_URL = 'https://scintillating-minnow-984.eu-west-1.convex.site/landing/order';

/** Заявка в CRM (Convex HTTP-эндпоинт /landing/order). Нужен CRM_ORDERS_SECRET (адрес — по умолчанию). */
async function sendToCrm(d: BookingPayload): Promise<Delivery> {
  const url = process.env.CRM_ORDERS_URL || CRM_DEFAULT_URL;
  const secret = process.env.CRM_ORDERS_SECRET;
  if (!secret) return 'off';
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${secret}` },
      body: JSON.stringify(d),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error('[booking] CRM ответила', res.status);
      return 'failed';
    }
    return 'ok';
  } catch (error) {
    console.error('[booking] не удалось связаться с CRM', error);
    return 'failed';
  }
}

/** Уведомление в Telegram. Нужны TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID. */
async function sendToTelegram(d: BookingPayload): Promise<Delivery> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return 'off';
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: toMessage(d),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error('[booking] Telegram ответил', res.status);
      return 'failed';
    }
    return 'ok';
  } catch (error) {
    console.error('[booking] не удалось связаться с Telegram', error);
    return 'failed';
  }
}
