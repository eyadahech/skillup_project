// Petites illustrations SVG pastel utilisées dans l'interface

export function LogoIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M4 7.5C4 6.1 5.1 5 6.5 5H13.5V22.5H6.5C5.1 22.5 4 21.4 4 20V7.5Z"
        fill="#DCDDF8"
        stroke="#7C63C9"
        strokeWidth="1.6"
      />
      <path
        d="M24 7.5C24 6.1 22.9 5 21.5 5H14.5V22.5H21.5C22.9 22.5 24 21.4 24 20V7.5Z"
        fill="#EAE4FA"
        stroke="#7C63C9"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
        fill="#DCDDF8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="#F7E6AE" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.5V4.5M12 19.5V21.5M4.5 12H2.5M21.5 12H19.5M5.6 5.6L7 7M17 17L18.4 18.4M18.4 5.6L17 7M7 17L5.6 18.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BooksPlantIllustration({ width = 130 }) {
  return (
    <svg width={width} viewBox="0 0 160 120" fill="none" aria-hidden="true">
      <circle cx="80" cy="64" r="48" fill="#EAE4FA" opacity="0.7" />
      {/* Pile de livres */}
      <rect x="34" y="84" width="92" height="18" rx="4" fill="#F7B2B7" stroke="#3B3752" strokeWidth="1.8" />
      <rect x="42" y="66" width="78" height="18" rx="4" fill="#9BD7E8" stroke="#3B3752" strokeWidth="1.8" />
      <rect x="38" y="48" width="84" height="18" rx="4" fill="#F7E6AE" stroke="#3B3752" strokeWidth="1.8" />
      <rect x="48" y="34" width="64" height="14" rx="4" fill="#CFEFE2" stroke="#3B3752" strokeWidth="1.8" />
      {/* Petit pot de plante */}
      <path d="M68 20H92L89 34H71L68 20Z" fill="#E8C99B" stroke="#3B3752" strokeWidth="1.8" />
      <path d="M80 20C80 12 72 8 67 11C71 16 75 19 80 20Z" fill="#9FD9B8" stroke="#3B3752" strokeWidth="1.6" />
      <path d="M80 20C80 11 88 7 93 11C89 16 85 19 80 20Z" fill="#7AD3B1" stroke="#3B3752" strokeWidth="1.6" />
    </svg>
  );
}

export function HeartIllustration({ width = 100 }) {
  return (
    <svg width={width} viewBox="0 0 120 96" fill="none" aria-hidden="true">
      <circle cx="60" cy="48" r="34" fill="#FDE0E6" opacity="0.8" />
      <path d="M16 44C34 38 46 50 60 44C74 38 86 50 104 44" stroke="#DCDDF8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 56C34 50 46 62 60 56C74 50 86 62 104 56" stroke="#DCDDF8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 68C34 62 46 74 60 68C74 62 86 74 104 68" stroke="#DCDDF8" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M60 72C60 72 34 55 34 38C34 29 41 23 49 23C54 23 58 26 60 30C62 26 66 23 71 23C79 23 86 29 86 38C86 55 60 72 60 72Z"
        fill="#F497A9"
        stroke="#3B3752"
        strokeWidth="2"
      />
    </svg>
  );
}

export function CalendarCheckIllustration({ width = 110 }) {
  return (
    <svg width={width} viewBox="0 0 130 100" fill="none" aria-hidden="true">
      <rect x="22" y="20" width="76" height="64" rx="10" fill="#FFFFFF" stroke="#3B3752" strokeWidth="2" />
      <path d="M22 30C22 24.5 26.5 20 32 20H88C93.5 20 98 24.5 98 30V36H22V30Z" fill="#DCDDF8" stroke="#3B3752" strokeWidth="2" />
      <rect x="38" y="13" width="6" height="13" rx="3" fill="#EAE4FA" stroke="#3B3752" strokeWidth="1.6" />
      <rect x="76" y="13" width="6" height="13" rx="3" fill="#EAE4FA" stroke="#3B3752" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="16" fill="#CFEFE2" />
      <path d="M51 60L57 66L70 53" stroke="#3B3752" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Crayon */}
      <path d="M90 68L108 50L115 57L97 75L88 77L90 68Z" fill="#F7E6AE" stroke="#3B3752" strokeWidth="1.8" />
    </svg>
  );
}

export function RobotIllustration({ width = 110 }) {
  return (
    <svg width={width} viewBox="0 0 130 110" fill="none" aria-hidden="true">
      {/* Antenne */}
      <line x1="65" y1="12" x2="65" y2="24" stroke="#3B3752" strokeWidth="2" />
      <circle cx="65" cy="10" r="4.5" fill="#DCDDF8" stroke="#3B3752" strokeWidth="1.8" />
      {/* Oreilles */}
      <rect x="24" y="38" width="10" height="20" rx="5" fill="#C4B5FD" stroke="#3B3752" strokeWidth="1.8" />
      <rect x="96" y="38" width="10" height="20" rx="5" fill="#C4B5FD" stroke="#3B3752" strokeWidth="1.8" />
      {/* Tête */}
      <rect x="33" y="24" width="64" height="44" rx="16" fill="#DCDDF8" stroke="#3B3752" strokeWidth="2" />
      <rect x="42" y="33" width="46" height="26" rx="10" fill="#B7DCF5" stroke="#3B3752" strokeWidth="1.6" />
      <circle cx="55" cy="44" r="2.6" fill="#3B3752" />
      <circle cx="75" cy="44" r="2.6" fill="#3B3752" />
      <path d="M59 51C62 54 68 54 71 51" stroke="#3B3752" strokeWidth="1.8" strokeLinecap="round" />
      {/* Corps */}
      <rect x="46" y="70" width="38" height="26" rx="10" fill="#EAE4FA" stroke="#3B3752" strokeWidth="2" />
      <rect x="35" y="74" width="10" height="18" rx="5" fill="#DCDDF8" stroke="#3B3752" strokeWidth="1.8" />
      <rect x="85" y="74" width="10" height="18" rx="5" fill="#DCDDF8" stroke="#3B3752" strokeWidth="1.8" />
      <circle cx="54" cy="96" r="5" fill="#F7E6AE" stroke="#3B3752" strokeWidth="1.8" />
      <circle cx="76" cy="96" r="5" fill="#F7E6AE" stroke="#3B3752" strokeWidth="1.8" />
    </svg>
  );
}

export function MagnifierBookIllustration({ width = 120 }) {
  return (
    <svg width={width} viewBox="0 0 140 110" fill="none" aria-hidden="true">
      <circle cx="70" cy="56" r="42" fill="#F7E6AE" opacity="0.55" />
      <path d="M26 32H68V84H26V32Z" fill="#FFFFFF" stroke="#3B3752" strokeWidth="2" />
      <path d="M72 32H114V84H72V32Z" fill="#FFFFFF" stroke="#3B3752" strokeWidth="2" />
      <line x1="34" y1="46" x2="60" y2="46" stroke="#DCDDF8" strokeWidth="3" strokeLinecap="round" />
      <line x1="34" y1="56" x2="58" y2="56" stroke="#DCDDF8" strokeWidth="3" strokeLinecap="round" />
      <line x1="80" y1="46" x2="106" y2="46" stroke="#DCDDF8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="62" cy="48" r="18" fill="#DCDDF8" fillOpacity="0.65" stroke="#3B3752" strokeWidth="2.2" />
      <line x1="49" y1="62" x2="36" y2="76" stroke="#F497A9" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function PlugIllustration({ width = 110 }) {
  return (
    <svg width={width} viewBox="0 0 130 100" fill="none" aria-hidden="true">
      <circle cx="65" cy="50" r="38" fill="#FEE2E2" opacity="0.7" />
      <path d="M22 50H42" stroke="#3B3752" strokeWidth="3" strokeLinecap="round" />
      <rect x="42" y="38" width="18" height="24" rx="5" fill="#DCDDF8" stroke="#3B3752" strokeWidth="2" />
      <line x1="60" y1="44" x2="68" y2="44" stroke="#3B3752" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="60" y1="56" x2="68" y2="56" stroke="#3B3752" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="76" y="38" width="18" height="24" rx="5" fill="#FDE0E6" stroke="#3B3752" strokeWidth="2" />
      <path d="M94 50H112" stroke="#3B3752" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function BrokenBookIllustration({ width = 140 }) {
  return (
    <svg width={width} viewBox="0 0 160 120" fill="none" aria-hidden="true">
      <path d="M24 26H70L65 56L72 94H24V26Z" fill="#FFFFFF" stroke="#3B3752" strokeWidth="2" />
      <path d="M88 26H134V94H86L92 58L88 26Z" fill="#FFFFFF" stroke="#3B3752" strokeWidth="2" />
      <rect x="34" y="38" width="22" height="18" rx="3" fill="#F7B2B7" />
      <rect x="98" y="64" width="26" height="16" rx="3" fill="#F7E6AE" />
      <circle cx="112" cy="46" r="18" fill="#DCDDF8" fillOpacity="0.8" stroke="#3B3752" strokeWidth="2" />
      <text x="106" y="53" fill="#E55353" fontSize="20" fontWeight="700">?</text>
      <line x1="125" y1="59" x2="140" y2="74" stroke="#7C63C9" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function EmptyCalendarIllustration({ width = 110 }) {
  return (
    <svg width={width} viewBox="0 0 130 100" fill="none" aria-hidden="true">
      <circle cx="65" cy="52" r="38" fill="#CFEFE2" opacity="0.6" />
      <rect x="28" y="24" width="74" height="58" rx="10" fill="#FFFFFF" stroke="#3B3752" strokeWidth="2" />
      <path d="M28 34C28 28.5 32.5 24 38 24H92C97.5 24 102 28.5 102 34V40H28V34Z" fill="#CFEFE2" stroke="#3B3752" strokeWidth="2" />
      <path d="M65 68V52" stroke="#3B3752" strokeWidth="2" strokeLinecap="round" />
      <path d="M65 58C65 51 57 48 53 51C57 55 61 57 65 58Z" fill="#7AD3B1" stroke="#3B3752" strokeWidth="1.6" />
      <path d="M65 56C65 49 73 46 77 49C73 53 69 55 65 56Z" fill="#9FD9B8" stroke="#3B3752" strokeWidth="1.6" />
    </svg>
  );
}

export function ChatBubbleIllustration({ width = 100 }) {
  return (
    <svg width={width} viewBox="0 0 120 96" fill="none" aria-hidden="true">
      <circle cx="60" cy="48" r="34" fill="#F7E6AE" opacity="0.7" />
      <path
        d="M24 28C24 22.5 28.5 18 34 18H86C91.5 18 96 22.5 96 28V58C96 63.5 91.5 68 86 68H52L34 80V68C28.5 68 24 63.5 24 58V28Z"
        fill="#FFFFFF"
        stroke="#3B3752"
        strokeWidth="2"
      />
      <circle cx="46" cy="43" r="4" fill="#7C63C9" />
      <circle cx="60" cy="43" r="4" fill="#9BD7E8" />
      <circle cx="74" cy="43" r="4" fill="#F497A9" />
    </svg>
  );
}
