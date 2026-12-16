import { MenuFormatProvider } from '@/components/global/MenuFormatProvider';
import Footer from '@/components/sections/Footer';
import Formats from '@/components/sections/Formats';
import Hero from '@/components/sections/Hero';
import Journal from '@/components/sections/Journal';
import Marquee from '@/components/sections/Marquee';
import MenuSection from '@/components/sections/MenuSection';
import Portfolio from '@/components/sections/Portfolio';
import Pricing from '@/components/sections/Pricing';
import Process from '@/components/sections/Process';
import Reviews from '@/components/sections/Reviews';
import Team from '@/components/sections/Team';

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Marquee />
        <MenuFormatProvider>
          <Formats />
          <MenuSection />
        </MenuFormatProvider>
        <Portfolio />
        <Team />
        <Process />
        <Pricing />
        <Reviews />
        <Journal />
      </main>
      <Footer />
    </>
  );
}
