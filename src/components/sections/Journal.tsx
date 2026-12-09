'use client';

import { ArrowUpRight } from 'lucide-react';
import Magnet from '@/components/reactbits/Magnet';
import { SectionHead } from '@/components/ui/SectionHead';
import { JOURNAL } from '@/data/journal';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/hooks';

const BTN =
  'cursor-target inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2.5 text-[0.74rem] uppercase tracking-[0.18em] text-gold transition-colors hover:bg-gold hover:text-ink';

export default function Journal() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  return (
    <section id="journal" className="bg-wine px-5 py-24 sm:px-10 lg:px-16 lg:py-36">
      <div className="mx-auto max-w-[88rem]">
        <SectionHead
          eyebrow="Журнал"
          title="Полезное о событиях и столе"
          text="Темы статей — заготовки. Когда материал готов, впишите ссылку в src/data/journal.ts."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {JOURNAL.map((post) => (
            <li key={post.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink/50 transition-colors hover:border-gold/50">
                <div className="aspect-[3/2] overflow-hidden">
                  {/* Слот под фото: подойдёт любой формат, поменяйте путь в данных. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[0.7rem] uppercase tracking-[0.28em] text-gold">{post.tag}</p>
                  <h3 className="mt-3 font-display text-2xl leading-snug">{post.title}</h3>
                  <div className="mt-auto pt-8">
                    <Magnet disabled={!fine || reduced} padding={60} magnetStrength={4} wrapperClassName="inline-block">
                      {post.href ? (
                        <a href={post.href} className={BTN}>
                          Читать <ArrowUpRight className="size-4" />
                        </a>
                      ) : (
                        <button type="button" aria-disabled="true" title="Статья скоро появится" className={BTN}>
                          Скоро <ArrowUpRight className="size-4" />
                        </button>
                      )}
                    </Magnet>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
