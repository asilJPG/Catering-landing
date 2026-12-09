'use client';

import ScrollReveal from '@/components/reactbits/ScrollReveal';
import { usePrefersReducedMotion } from '@/lib/hooks';

const TEXT =
  'AYYOM — про дни, которые хочется повторять. Мы берём на себя кухню, посуду, мебель и сервис, чтобы вы оставались гостем на собственном празднике: накрытый стол, спокойные детали и внимание к каждому.';

export default function Philosophy() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="philosophy"
      className="relative bg-wine px-5 py-32 sm:px-10 lg:px-16 lg:py-44"
    >
      <div className="mx-auto max-w-5xl">
        <p className="mb-10 flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.34em] text-gold">
          <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
          Философия
        </p>
        {reduced ? (
          <p className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.25] text-ivory">{TEXT}</p>
        ) : (
          <ScrollReveal
            baseOpacity={0.12}
            enableBlur
            baseRotation={2}
            blurStrength={5}
            textClassName="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.25] text-ivory"
          >
            {TEXT}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
