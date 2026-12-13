/**
 * Custom vector brand mark and compact badge for Trans Copacabana 1 MEM.
 * Combines a crimson aerodynamic double-decker silhouette with an Andean gold arc.
 */

export function BrandLogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-svg"
    >
      <defs>
        <linearGradient id="tcRing" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC0618" />
          <stop offset="100%" stopColor="#8E0410" />
        </linearGradient>
        <linearGradient id="tcGold" x1="8" y1="28" x2="32" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6BD6A" />
          <stop offset="100%" stopColor="#FCE7A8" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="#131417" stroke="url(#tcRing)" strokeWidth="1.75" />
      <path
        d="M8.5 26.5C13.2 29.8 26.8 29.8 31.5 26.5"
        stroke="url(#tcGold)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="10.5" y="11" width="19" height="12.5" rx="4" fill="url(#tcRing)" />
      <rect x="12.5" y="13" width="15" height="4" rx="1.4" fill="#FFFFFF" fillOpacity="0.92" />
      <rect x="12.5" y="18.2" width="10" height="2.6" rx="1" fill="#FFFFFF" fillOpacity="0.45" />
      <circle cx="25.8" cy="19.5" r="1.4" fill="#FCE7A8" />
      <circle cx="14.5" cy="24.5" r="1.8" fill="#F8F8F8" />
      <circle cx="25.5" cy="24.5" r="1.8" fill="#F8F8F8" />
    </svg>
  );
}

export function BrandBadge() {
  return (
    <span className="catalog-badge" aria-hidden="true">
      <BrandLogoMark size={34} />
    </span>
  );
}
