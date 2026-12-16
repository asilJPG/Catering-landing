/**
 * Учитывать ли системную настройку «Уменьшить движение» (macOS: Универсальный доступ → Дисплей).
 * false — анимации (перелёт логотипа, волна, появление блоков) работают у всех, как задумано дизайном.
 * true — у людей с этой настройкой анимации отключаются (рекомендуется для доступности).
 */
export const HONOR_REDUCED_MOTION = false;

/** Media query «пользователь просит меньше движения»; при HONOR_REDUCED_MOTION=false не срабатывает никогда. */
export const REDUCED_QUERY = HONOR_REDUCED_MOTION ? '(prefers-reduced-motion: reduce)' : 'not all';
/** Противоположный запрос: «движение разрешено». */
export const MOTION_OK_QUERY = HONOR_REDUCED_MOTION ? '(prefers-reduced-motion: no-preference)' : 'all';
