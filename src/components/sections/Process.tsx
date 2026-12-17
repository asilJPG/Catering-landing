import { SectionHead } from '@/components/ui/SectionHead';
import { PROCESS } from '@/data/process';

/** «От заявки до уборки»: четыре шага на золотой линии-таймлайне (на телефоне линия вертикальная). */
export default function Process() {
  return (
    <section id="process" className="theme-dark relative bg-wine px-5 py-24 sm:px-10 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[96rem]">
        <SectionHead eyebrow="Как проходит" title="От заявки *до уборки*" />

        <ol className="relative mt-14 grid gap-6 pl-9 sm:grid-cols-2 sm:pl-0 lg:grid-cols-4 lg:gap-6 lg:pt-10">
          {/* линия: вертикальная на телефоне, горизонтальная на широком экране */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[0.6rem] top-6 w-px bg-gradient-to-b from-gold/0 via-gold/70 to-gold/0 sm:hidden lg:block lg:bottom-auto lg:left-6 lg:right-6 lg:top-[0.6rem] lg:h-px lg:w-auto lg:bg-gradient-to-r lg:from-gold/0 lg:via-gold/70 lg:to-gold/0"
          />
          {PROCESS.map((step) => (
            <li key={step.number} className="group relative">
              <span
                aria-hidden="true"
                className="absolute -left-9 top-8 size-[1.15rem] rounded-full border-2 border-gold bg-wine shadow-[0_0_0_5px_rgba(201,164,106,0.15)] transition-colors group-hover:bg-gold sm:hidden lg:left-8 lg:top-[-2.5rem] lg:block"
              />
              <div className="relative flex h-full min-h-[26rem] flex-col overflow-hidden rounded-[2rem] border border-line bg-ink p-7 transition-[transform,border-color,box-shadow] duration-500 group-hover:-translate-y-2 group-hover:border-gold/60 group-hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={step.photo}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover opacity-60 transition-[transform,opacity] duration-700 group-hover:scale-105 group-hover:opacity-80"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/20" />

                <div className="relative flex flex-col items-start gap-4">
                  <span className="font-display text-7xl leading-none text-gold/55 transition-colors duration-500 group-hover:text-gold">
                    {step.number}
                  </span>
                  <span className="whitespace-nowrap rounded-full border border-gold/40 bg-ink/60 px-3 py-1 text-[0.85rem] uppercase tracking-[0.18em] text-gold backdrop-blur">
                    {step.term}
                  </span>
                </div>

                <div className="relative mt-auto pt-24">
                  <h3 className="font-display text-3xl leading-tight text-ivory">{step.title}</h3>
                  <ul className="mt-4 flex flex-col gap-2 text-[1.05rem] leading-snug text-ivory/85">
                    {step.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
