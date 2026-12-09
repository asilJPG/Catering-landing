'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import { usePrefersReducedMotion } from '@/lib/hooks';

export default function ScrollProgress() {
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-gold/70 via-gold to-gold-soft"
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
    />
  );
}
