// Фото команды лежат в public/team. Позиция (position) — какая часть фото остаётся в кадре в широкой карточке.
export const TEAM = [
  {
    id: 1,
    name: "Азимхонов Аббосхон",
    role: "Менеджер",
    image: "/team/team-01.webp",
    position: "50% 36%",
  },
  {
    id: 2,
    name: "Машрабжанов Оллойор",
    role: "Менеджер",
    image: "/team/team-02.webp",
    position: "50% 42%",
  },
  {
    id: 3,
    name: "Бойматов Шохрух",
    role: "Главный бариста",
    image: "/team/team-03.webp",
    position: "45% 32%",
  },
  {
    id: 4,
    name: "Официант",
    role: "Сервис",
    image: "/team/team-04.webp",
    position: "55% 38%",
  },
  {
    id: 5,
    name: "Официант",
    role: "Сервис",
    image: "/team/team-04.webp",
    position: "55% 38%",
  },
] as const;
