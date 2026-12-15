// Золотые искры на первом экране: позиции заданы заранее, чтобы разметка на сервере и в браузере совпадала.
const SPARKS = [
  [8, 22, 5, 0], [16, 70, 3, 2.4], [24, 38, 4, 1.1], [33, 84, 3, 3.6], [41, 16, 5, 0.6],
  [49, 58, 3, 2.9], [57, 90, 4, 1.8], [64, 30, 3, 4.1], [72, 66, 5, 0.9], [79, 12, 3, 3.2],
  [86, 48, 4, 2.0], [93, 78, 3, 1.4], [12, 52, 3, 3.9], [68, 44, 4, 2.6], [88, 26, 3, 0.3],
] as const;

export default function HeroSparks() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden" aria-hidden="true">
      {SPARKS.map(([left, top, size, delay], i) => (
        <span
          key={i}
          className="hero-spark absolute rounded-full bg-gold"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  );
}
