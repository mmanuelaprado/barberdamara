import { BRAND_CONFIG } from '../config/brand';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  const sizeClasses =
    variant === 'footer'
      ? 'h-16 w-16 sm:h-20 sm:w-20'
      : 'h-14 w-14 sm:h-16 sm:w-16 md:h-[72px] md:w-[72px]';

  return (
    <span className="inline-flex items-center justify-center shrink-0">
      <img
        src={BRAND_CONFIG.officialLogoUrl}
        alt="Mara Barber — Barbearia desde 1990"
        referrerPolicy="no-referrer"
        className={`${sizeClasses} object-contain select-none`}
      />
    </span>
  );
}
