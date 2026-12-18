import Footer from '@/components/sections/Footer';
import Formats from '@/components/sections/Formats';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import MenuSection from '@/components/sections/MenuSection';
import Portfolio from '@/components/sections/Portfolio';
import Pricing from '@/components/sections/Pricing';
import Process from '@/components/sections/Process';
import Reviews from '@/components/sections/Reviews';
import { getMenu } from '@/lib/menu';
import { getPortfolio } from '@/lib/portfolio';
import Team from '@/components/sections/Team';

export default async function Home() {
  const [menu, portfolio] = await Promise.all([getMenu(), getPortfolio()]);
  return (
    <>
      <main id="main">
        <Hero />
        <Marquee />
        <Formats />
        <MenuSection sections={menu.sections} />
        <Portfolio items={portfolio.items} categories={portfolio.categories} />
        <Team />
        <Process />
        <Pricing />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
