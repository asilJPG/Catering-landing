import { SectionHead } from '@/components/ui/SectionHead';
import { PROCESS } from '@/data/process';

/** «От заявки до уборки»: четыре шага в ряд (на телефоне — столбиком). Без закрепления и горизонтальной прокрутки, чтобы блок не ломался. */
export default function Process() {
  return (
    <section id="process" className="theme-dark relative bg-wine px-5 py-24 sm:px-10 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[96rem]">
        <SectionHead eyebrow="Как проходит" title="От заявки *до уборки*" />

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS.map((step) => (
            <li
              key={step.number}
              className="flex min-h-[18rem] flex-col justify-between rounded-[2rem] border border-line bg-gradient-to-br from-wine-2 to-ink p-8"
            >
              <span className="font-display text-7xl leading-none text-gold/60">{step.number}</span>
              <div className="mt-10">
                <h3 className="font-display text-3xl text-ivory">{step.title}</h3>
                <p className="mt-3 text-[1.15rem] leading-relaxed text-ivory/85">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
