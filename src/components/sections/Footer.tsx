'use client';

import { useBooking } from '@/components/global/BookingProvider';
import { LogoFull } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { NAV, SITE, phoneHref } from '@/data/site';
import { useClientValue } from '@/lib/hooks';

export default function Footer() {
  const { open } = useBooking();
  // Год берём в браузере, чтобы сборка не «замораживала» его.
  const year = useClientValue(() => new Date().getFullYear());

  const contacts = [
    SITE.phone && { label: 'Телефон', value: SITE.phone, href: phoneHref(SITE.phone) },
    SITE.email && { label: 'Почта', value: SITE.email, href: `mailto:${SITE.email}` },
    SITE.telegram && { label: 'Telegram', value: SITE.telegram.replace(/^https?:\/\//, ''), href: SITE.telegram },
    SITE.instagram && { label: 'Instagram', value: SITE.instagram.replace(/^https?:\/\//, ''), href: SITE.instagram },
    SITE.address && { label: 'Адрес', value: SITE.address },
    SITE.hours && { label: 'Часы', value: SITE.hours },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <footer id="contacts" className="relative overflow-hidden bg-ink px-5 pb-10 pt-24 sm:px-10 lg:px-16 lg:pt-36">
      <div className="mx-auto max-w-[88rem]">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="mb-6 flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.34em] text-gold">
              <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
              Контакты
            </p>
            <h2 className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[1.02]">
              Расскажите
              <br />
              о событии
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ivory/60">
              Оставьте заявку: формат, дата и число гостей. Подготовим меню и смету.
            </p>
            <Button className="mt-10" onClick={() => open()}>
              Оставить заявку
            </Button>
          </div>

          <div className="flex flex-col gap-10">
            {contacts.length > 0 ? (
              <dl className="flex flex-col gap-5">
                {contacts.map((c) => (
                  <div key={c.label}>
                    <dt className="text-[0.7rem] uppercase tracking-[0.28em] text-gold">{c.label}</dt>
                    <dd className="mt-1 text-lg text-ivory">
                      {c.href ? (
                        <a href={c.href} className="cursor-target underline-offset-4 hover:underline">
                          {c.value}
                        </a>
                      ) : (
                        c.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-sm leading-relaxed text-ivory/45">
                Телефон, почта и соцсети появятся здесь, когда вы впишете их в src/data/site.ts.
              </p>
            )}

            <nav aria-label="Разделы сайта">
              <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-ivory/65">
                {NAV.map((n) => (
                  <li key={n.link}>
                    <a href={n.link} className="cursor-target hover:text-gold">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-24 flex flex-col items-center gap-10 border-t border-line pt-12 text-gold">
          <LogoFull />
          <p className="text-xs uppercase tracking-[0.24em] text-ivory/40">
            © {year ?? ''} {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
