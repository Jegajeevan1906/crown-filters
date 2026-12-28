interface CrownLogoProps {
  variant?: 'default' | 'light';
  className?: string;
}

export function CrownLogo({ variant = 'default', className = '' }: CrownLogoProps) {
  const isLight = variant === 'light';

  return (
    <span
      className={`inline-flex items-center gap-2 select-none sm:gap-2.5 ${
        isLight ? 'rounded-lg bg-white px-3 py-1.5 shadow-sm' : ''
      } ${className}`}
    >
      <img
        src="/images/crown-emblem.webp"
        alt=""
        aria-hidden="true"
        className="h-8 w-auto shrink-0 object-contain sm:h-11"
      />
      <img
        src="/images/crown-wordmark.webp"
        alt="Crown Filters"
        className="h-5.5 w-auto shrink-0 object-contain sm:h-8"
      />
    </span>
  );
}
