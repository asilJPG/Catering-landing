'use client';

import StaggeredMenu from '@/components/reactbits/StaggeredMenu';
import { NAV, SITE } from '@/data/site';

// Логотип в шапке рисует BrandMark (он переезжает туда с первого экрана), поэтому в меню логотип прозрачный.
const TRANSPARENT_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

export default function SiteMenu() {
  const socials = [
    SITE.telegram && { label: 'Telegram', link: SITE.telegram },
    SITE.instagram && { label: 'Instagram', link: SITE.instagram },
  ].filter(Boolean) as { label: string; link: string }[];

  return (
    <div className="lg:hidden">
    <StaggeredMenu
      isFixed
      position="right"
      items={NAV.map((n) => ({ label: n.label, ariaLabel: `Перейти: ${n.label}`, link: n.link }))}
      socialItems={socials}
      displaySocials={socials.length > 0}
      displayItemNumbering
      colors={['#2A0D17', '#1D070E']}
      accentColor="#C9A46A"
      menuButtonColor="#EFE3D0"
      openMenuButtonColor="#C9A46A"
      changeMenuColorOnOpen
      closeOnClickAway
      logoUrl={TRANSPARENT_PIXEL}
    />
    </div>
  );
}
