'use client';

import { useBooking } from '@/components/global/BookingProvider';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { FORMATS } from '@/data/formats';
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
    <>
      <footer id="contacts" className="theme-dark relative z-10 -mt-10 rounded-t-[2.5rem] bg-ink px-5 pb-6 pt-12 sm:px-10 lg:-mt-14 lg:rounded-t-[3.5rem] lg:px-14">
        <div className="mx-auto max-w-[96rem]">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.1fr_0.8fr_1.4fr_1.2fr] lg:gap-10">
            <div className="text-gold">
              <Logo className="w-40" />
              <p className="mt-4 max-w-[16rem] text-[0.95rem] leading-snug text-ivory/70">Кейтеринг в Узбекистане: банкеты, фуршеты и кофе-брейки</p>
            </div>

            <FooterColumn title="Форматы">
              {FORMATS.map((f) => (
                <li key={f.id}>
                  <button type="button" onClick={() => open({ occasion: f.occasion })} className="text-left hover:text-gold">
                    {f.title}
                  </button>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Разделы" cols>
              {NAV.map((n) => (
                <li key={n.link}>
                  <a href={n.link} className="hover:text-gold">
                    {n.label}
                  </a>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="Контакты">
              {contacts.length > 0 ? (
                contacts.map((c) => (
                  <li key={c.label}>
                    {c.href ? (
                      <a href={c.href} className="hover:text-gold">
                        {c.value}
                      </a>
                    ) : (
                      c.value
                    )}
                  </li>
                ))
              ) : (
                <li className="text-ivory/60">Появятся, когда вы впишете их в src/data/site.ts</li>
              )}
              <li className="pt-2">
                <Button variant="ghost" onClick={() => open()}>
                  Онлайн-заявка
                </Button>
              </li>
            </FooterColumn>
          </div>

          <p className="mt-8 border-t border-line pt-4 text-sm uppercase tracking-[0.24em] text-ivory/60">
            © {year ?? ''} {SITE.name}
          </p>
        </div>
      </footer>
    </>
  );
}

function FooterColumn({ title, children, cols }: { title: string; children: React.ReactNode; cols?: boolean }) {
  return (
    <div>
      <h3 className="text-[0.9rem] uppercase tracking-[0.3em] text-gold">{title}</h3>
      <ul className={`mt-4 text-[0.95rem] text-ivory/82 ${cols ? 'grid grid-cols-2 gap-x-6 gap-y-2.5' : 'flex flex-col gap-2.5'}`}>{children}</ul>
    </div>
  );
}
