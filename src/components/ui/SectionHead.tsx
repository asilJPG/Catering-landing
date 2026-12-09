import type { ReactNode } from 'react';

/** Разбирает «Три формата — одно *качество*» и выделяет слово в звёздочках курсивом. */
export function Accent({ text, tone = 'dark' }: { text: string; tone?: 'dark' | 'light' }) {
  const parts: ReactNode[] = text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? (
      <em key={i} className={`font-display italic ${tone === 'dark' ? 'text-gold' : 'text-burgundy'}`}>
        {part.slice(1, -1)}
      </em>
    ) : (
      part
    )
  );
  return <>{parts}</>;
}

export function SectionHead({
  eyebrow,
  title,
  text,
  tone = 'dark',
  className = '',
}: {
  eyebrow: string;
  title: string;
  text?: string;
  /** dark — для тёмных блоков, light — для светлых (слоновая кость). */
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const light = tone === 'light';
  return (
    <header className={`max-w-3xl ${className}`}>
      <p
        className={`mb-5 flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.34em] ${
          light ? 'text-burgundy' : 'text-gold'
        }`}
      >
        <span className={`h-px w-10 ${light ? 'bg-burgundy/50' : 'bg-gold/60'}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`font-display text-[clamp(2.2rem,5.2vw,4.4rem)] leading-[1.04] ${
          light ? 'text-ink' : 'text-ivory'
        }`}
      >
        <Accent text={title} tone={tone} />
      </h2>
      {text ? (
        <p className={`mt-5 max-w-xl text-base leading-relaxed ${light ? 'text-ink/65' : 'text-ivory/65'}`}>{text}</p>
      ) : null}
    </header>
  );
}
