export function SectionHead({
  eyebrow,
  title,
  text,
  className = '',
}: {
  eyebrow: string;
  title: string;
  text?: string;
  className?: string;
}) {
  return (
    <header className={`max-w-3xl ${className}`}>
      <p className="mb-5 flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.34em] text-gold">
        <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(2.1rem,5vw,4rem)] leading-[1.05] text-ivory">{title}</h2>
      {text ? <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/65">{text}</p> : null}
    </header>
  );
}
