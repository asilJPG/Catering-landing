export const OCCASIONS = [
  'Свадьба',
  'Банкет / юбилей',
  'Корпоратив',
  'Фуршет / презентация',
  'Кофе-брейк / конференция',
  'Другое',
] as const;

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
