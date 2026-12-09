import Image from 'next/image';

// Настоящие логотипы AYYOM лежат в public/assets: символ, словесный знак и полный логотип (золото, PNG).
// Размер задаётся через className (например, size-8 или h-7 w-auto).
export function LogoSymbol({ className = '' }: { className?: string }) {
  return <Image src="/assets/logo-symbol.png" alt="" width={513} height={516} className={className} aria-hidden="true" />;
}

export function LogoWord({ className = '' }: { className?: string }) {
  return <Image src="/assets/logo-wordmark.png" alt="AYYOM Catering" width={848} height={220} className={`w-auto ${className}`} />;
}

export function LogoFull({ className = '' }: { className?: string }) {
  return <Image src="/assets/logo-full.png" alt="AYYOM Catering" width={848} height={750} className={`h-auto ${className}`} />;
}
