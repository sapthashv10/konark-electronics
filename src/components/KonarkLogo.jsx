export function KonarkLogo({ className = 'h-10 w-10' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="konarkBrandSun" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E50914" />
          <stop offset="100%" stopColor="#FF4500" />
        </linearGradient>
      </defs>
      <g fill="url(#konarkBrandSun)">
        <rect x="29" y="2" width="6" height="9" rx="2" />
        <rect x="29" y="53" width="6" height="9" rx="2" />
        <rect x="2" y="29" width="9" height="6" rx="2" />
        <rect x="53" y="29" width="9" height="6" rx="2" />
        <rect x="29" y="2" width="6" height="9" rx="2" transform="rotate(30 32 32)" />
        <rect x="29" y="2" width="6" height="9" rx="2" transform="rotate(60 32 32)" />
        <rect x="29" y="2" width="6" height="9" rx="2" transform="rotate(120 32 32)" />
        <rect x="29" y="2" width="6" height="9" rx="2" transform="rotate(150 32 32)" />
        <rect x="29" y="2" width="6" height="9" rx="2" transform="rotate(210 32 32)" />
        <rect x="29" y="2" width="6" height="9" rx="2" transform="rotate(240 32 32)" />
        <rect x="29" y="2" width="6" height="9" rx="2" transform="rotate(300 32 32)" />
        <rect x="29" y="2" width="6" height="9" rx="2" transform="rotate(330 32 32)" />
      </g>
      <circle cx="32" cy="32" r="22" fill="url(#konarkBrandSun)" />
      <circle cx="32" cy="32" r="18.5" fill="#0B1020" />
      <path
        d="M22.5 23.5V40.5M22.5 32L31 23.5M26 29.2L31.8 40.5M35.5 23.5H43.5M35.5 32H42M35.5 40.5H43.5M35.5 23.5V40.5"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="20" r="2.2" fill="#FF4500" />
    </svg>
  );
}
