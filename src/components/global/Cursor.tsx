'use client';

import TargetCursor from '@/components/reactbits/TargetCursor';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/hooks';

/** Кастомный курсор только для мыши и без «reduced motion»; на тач-экранах его нет. */
export default function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  if (!fine || reduced) return null;

  return (
    <TargetCursor
      targetSelector=".cursor-target"
      cursorColor="#C9A46A"
      cursorColorOnTarget="#EFE3D0"
      spinDuration={3}
      hoverDuration={0.25}
      hideDefaultCursor
      clickEffect
    />
  );
}
