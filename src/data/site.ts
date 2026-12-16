// Контакты и ссылки. Пустые поля на сайте не показываются — впишите настоящие, когда они появятся.
export const SITE = {
  name: "AYYOM",
  headline: "Каждый день — праздник",
  region: "Узбекистан",
  phone: "", // например '+998 90 000 00 00'
  email: "", // корпоративная почта
  telegram: "", // например 'https://t.me/ayyom'
  instagram: "https://instagram.com/ayyom.catering", // например 'https://instagram.com/ayyom'
  address: "проспект Алишера Навоий, 53B, Фергана",
  hours: "9:00 - 22:00",
  /** Фото для первого экрана (например '/hero.jpg' из папки public). Пусто — фон из северного сияния. */
  heroImage: "",
};

export const NAV = [
  { label: "Форматы", link: "#formats", pill: true },
  { label: "Меню", link: "#menu", pill: true },
  { label: "Портфолио", link: "#portfolio", pill: false },
  { label: "Команда", link: "#team", pill: true },
  { label: "Как проходит", link: "#process", pill: false },
  { label: "Уровни", link: "#pricing", pill: true },
  { label: "Отзывы", link: "#reviews", pill: true },
  { label: "Журнал", link: "#journal", pill: false },
  { label: "Контакты", link: "#contacts", pill: false },
];

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}
