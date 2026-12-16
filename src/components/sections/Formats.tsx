'use client';

import { ArrowUpRight } from 'lucide-react';
import { useMenuFormat } from '@/components/global/MenuFormatProvider';
import TiltedCard from '@/components/reactbits/TiltedCard';
import { SectionHead } from '@/components/ui/SectionHead';
import { FORMATS } from '@/data/formats';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/hooks';

export default function Formats() {
  const { showMenu } = useMenuFormat();
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const tilt = fine && !reduced;

  return (
    <section id="formats" className="relative bg-ink px-5 py-24 sm:px-10 lg:px-14 lg:py-36">
      <div className="mx-auto max-w-[96rem]">
        <SectionHead
          eyebrow="Форматы"
          title="Три формата — одно *качество*"
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {FORMATS.map((f) => (
            <li key={f.id}>
              <TiltedCard
                imageSrc={f.image}
                altText={f.title}
                captionText={`${f.title}: смотреть меню`}
                containerHeight="min(74vh, 36rem)"
                containerWidth="100%"
                imageHeight="100%"
                imageWidth="100%"
                rotateAmplitude={tilt ? 7 : 0}
                scaleOnHover={tilt ? 1.03 : 1}
                showTooltip={false}
                radius={32}
                onClick={() => showMenu(f.id)}
                displayOverlayContent
                overlayContent={
                  <div className="theme-dark flex h-full flex-col justify-end bg-transparent p-3">
                    <div className="flex items-end justify-between gap-4 rounded-[1.6rem] border border-white/10 bg-ink/60 p-5 backdrop-blur-md">
                      <div className="min-w-0 text-left">
                        <p className="text-[0.9rem] uppercase tracking-[0.3em] text-gold">{f.number}</p>
                        <h3 className="mt-1 font-display text-3xl leading-none text-ivory">{f.title}</h3>
                        <p className="mt-3 line-clamp-3 text-[1.05rem] leading-relaxed text-ivory/85">{f.text}</p>
                        <p className="mt-3 text-[0.85rem] uppercase tracking-[0.22em] text-gold">Смотреть меню</p>
                      </div>
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-ink" aria-hidden="true">
                        <ArrowUpRight className="size-5" />
                      </span>
                    </div>
                  </div>
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
