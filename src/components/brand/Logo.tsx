import Image from 'next/image';

// Логотип AYYOM Catering: public/assets/logo.png (слоновая кость + золото, прозрачный фон, для тёмных блоков).
// Размер задаётся через className (например, h-9 или w-56).
export function Logo({ className = '', priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image src="/assets/logo.png" alt="AYYOM Catering" width={1132} height={332} priority={priority} className={`h-auto ${className}`} />
  );
}
