export const OCCASIONS = [
  'Свадьба',
  'Банкет / юбилей',
  'Корпоратив',
  'Фуршет / презентация',
  'Кофе-брейк / конференция',
  'Другое',
] as const;

/** Повод → формат в CRM (id форматов из /landing/menu). Для «Другое» формата нет: показываем всё меню. */
export const OCCASION_FORMAT: Record<string, string | null> = {
  'Свадьба': 'banquet',
  'Банкет / юбилей': 'banquet',
  'Корпоратив': 'banquet',
  'Фуршет / презентация': 'buffet',
  'Кофе-брейк / конференция': 'coffee_break',
  'Другое': null,
};

export type BookingPayload = {
  occasion: string;
  date: string; // YYYY-MM-DD
  guests: number;
  name: string;
  phone: string;
  comment: string;
  /** Ловушка для ботов: люди это поле не видят и не заполняют. */
  website?: string;
};
