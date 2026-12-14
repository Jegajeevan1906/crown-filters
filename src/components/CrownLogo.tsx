interface CrownLogoProps {
  variant?: 'default' | 'light';
  className?: string;
}

export function CrownLogo({ variant = 'default', className = '' }: CrownLogoProps) {
  const isLight = variant === 'light';
  const primaryText = isLight ? 'text-white' : 'text-[#073B5C]';
  const subText = isLight ? 'text-[#80DDE5]' : 'text-[#64748B]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer clean architectural water shield */}
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="9"
          fill={isLight ? 'rgba(255,255,255,0.08)' : '#F3F8FA'}
          stroke={isLight ? '#36BFD0' : '#DCE7ED'}
          strokeWidth="1.5"
        />
        {/* Crown geometry formed by three filtration crests over a pure drop */}
        <path
          d="M11 16L14.5 11.5L20 15.5L25.5 11.5L29 16"
          stroke={isLight ? '#80DDE5' : '#073B5C'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 17.5C20 17.5 14 23.2 14 27C14 30.3137 16.6863 33 20 33C23.3137 33 26 30.3137 26 27C26 23.2 20 17.5 20 17.5Z"
          fill="#36BFD0"
          fillOpacity="0.22"
          stroke={isLight ? '#36BFD0' : '#1261A0'}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 27.5C17.5 28.8807 18.6193 30 20 30"
          stroke={isLight ? '#80DDE5' : '#36BFD0'}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-[Manrope] text-[17px] font-extrabold tracking-[0.06em] uppercase ${primaryText}`}
        >
          CROWN <span className="font-semibold text-[#36BFD0]">FILTERS</span>
        </span>
        <span className={`mt-0.5 text-[10px] font-medium tracking-[0.14em] uppercase ${subText}`}>
          Water Solutions
        </span>
      </span>
    </span>
  );
}

