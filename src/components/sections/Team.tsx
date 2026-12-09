'use client';

import TiltedCard from '@/components/reactbits/TiltedCard';
import { SectionHead } from '@/components/ui/SectionHead';
import { TEAM } from '@/data/team';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/hooks';

export default function Team() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const tilt = fine && !reduced;

  return (
    <section id="team" className="bg-ink px-5 py-24 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[88rem]">
        <SectionHead
          eyebrow="Команда"
          title="Люди, которые накрывают ваш стол"
          text="Имена и фото — заглушки. Впишите настоящих людей в src/data/team.ts."
        />

        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {TEAM.map((m) => (
            <li key={m.id} className="flex flex-col items-center">
              <div className="w-full max-w-[17rem]">
                <TiltedCard
                  imageSrc={m.image}
                  altText={`${m.name} — место для фото`}
                  captionText={m.name}
                  containerHeight="clamp(15rem, 32vw, 22rem)"
                  containerWidth="100%"
                  imageHeight="100%"
                  imageWidth="100%"
                  rotateAmplitude={tilt ? 12 : 0}
                  scaleOnHover={tilt ? 1.05 : 1}
                  showTooltip={false}
                  radius={22}
                />
              </div>
              <p className="mt-5 font-display text-xl">{m.name}</p>
              <p className="mt-1 text-[0.72rem] uppercase tracking-[0.24em] text-gold">{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
