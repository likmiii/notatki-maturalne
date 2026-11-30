export const MASCOT_NAME = 'Spajk';

export type MascotMood = 'idle' | 'study' | 'cheer';
export type MascotSize = 'sm' | 'md' | 'lg';

interface HedgehogMascotProps {
  mood?: MascotMood;
  size?: MascotSize;
  className?: string;
}

const SIZE_MAP: Record<MascotSize, string> = {
  sm: 'w-11 h-11',
  md: 'w-16 h-16',
  lg: 'w-20 h-20',
};

/**
 * Spajk — oryginalny leśny jeżyk Maturozy (kasztanowe kolce, kremowy pyszczek, botaniczny szaliczek).
 * Oznaczony aria-hidden="true", aby nie wpływał na licznik rycin naukowych SVG[role="img"].
 */
export function HedgehogMascot({
  mood = 'idle',
  size = 'md',
  className = '',
}: HedgehogMascotProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={`${SIZE_MAP[size]} shrink-0 select-none ${className}`}
    >
      {/* Miękkie tło */}
      <circle cx="48" cy="50" r="42" fill="#EEF5F1" />

      {/* Mała gwiazdka satysfakcji w trybie cheer */}
      {mood === 'cheer' && (
        <path
          d="M78 15 L80.1 19.6 L85.1 20.2 L81.4 23.6 L82.4 28.5 L78 26 L73.6 28.5 L74.6 23.6 L70.9 20.2 L75.9 19.6 Z"
          fill="#B45309"
        />
      )}

      {/* Cień pod łapkami */}
      <ellipse cx="48" cy="83" rx="22" ry="3.5" fill="#154734" fillOpacity="0.12" />

      {/* Kasztanowy płaszcz kolców */}
      <path
        d="M22 65 C15 62 12 55 15 48 C11 43 13 35 19 32 C18 25 24 19 31 20 C35 14 44 13 50 17 C57 14 66 17 69 24 C76 26 80 34 77 42 C80 49 77 59 71 64 C66 68 58 70 48 70 C36 70 27 68 22 65 Z"
        fill="#6B4C35"
      />
      {/* Druga warstwa jaśniejszych igiełek */}
      <path
        d="M23 56 C19 52 19 46 23 42 C21 36 25 29 31 28 C33 22 41 19 48 22 C54 19 62 22 64 28 C70 30 72 37 69 43 L27 59 Z"
        fill="#856146"
      />
      {/* Delikatne kreski faktury kolców */}
      <g stroke="#A68265" strokeWidth="1.6" strokeLinecap="round">
        <line x1="25" y1="36" x2="29" y2="39" />
        <line x1="34" y1="26" x2="37" y2="30" />
        <line x1="46" y1="22" x2="47" y2="27" />
        <line x1="58" y1="25" x2="56" y2="30" />
        <line x1="21" y1="49" x2="26" y2="50" />
        <line x1="29" y1="45" x2="33" y2="48" />
      </g>

      {/* Zaokrąglone uszka */}
      <circle cx="34" cy="34" r="5.5" fill="#6B4C35" />
      <circle cx="34" cy="34" r="3" fill="#F2D0B6" />
      <circle cx="62" cy="34" r="5.5" fill="#6B4C35" />
      <circle cx="62" cy="34" r="3" fill="#F2D0B6" />

      {/* Kremowy brzuszek i pyszczek */}
      <ellipse cx="48" cy="64" rx="18" ry="14" fill="#FDF6E7" />
      <path
        d="M31 49 C31 38 39 31 48 31 C57 31 65 38 65 49 C65 58 58 63 48 63 C38 63 31 58 31 49 Z"
        fill="#FDF6E7"
      />

      {/* Różane policzki */}
      <ellipse cx="37.5" cy="51" rx="3.4" ry="2" fill="#EFA892" opacity="0.65" />
      <ellipse cx="58.5" cy="51" rx="3.4" ry="2" fill="#EFA892" opacity="0.65" />

      {/* Oczka */}
      <circle cx="42" cy="45" r="3.1" fill="#181917" />
      <circle cx="42.9" cy="43.8" r="1.1" fill="#FFFFFF" />
      <circle cx="54" cy="45" r="3.1" fill="#181917" />
      <circle cx="54.9" cy="43.8" r="1.1" fill="#FFFFFF" />

      {/* Okularki w trybie nauki */}
      {mood === 'study' && (
        <g stroke="#154734" strokeWidth="1.5" fill="none">
          <circle cx="42" cy="45" r="5.4" fill="#FFFFFF" fillOpacity="0.16" />
          <circle cx="54" cy="45" r="5.4" fill="#FFFFFF" fillOpacity="0.16" />
          <line x1="47.4" y1="45" x2="48.6" y2="45" />
          <line x1="36.6" y1="44.5" x2="32.5" y2="43" />
          <line x1="59.4" y1="44.5" x2="63.5" y2="43" />
        </g>
      )}

      {/* Nosek i uśmiech */}
      <ellipse cx="48" cy="50.5" rx="3.3" ry="2.3" fill="#292524" />
      <circle cx="47.1" cy="49.9" r="0.7" fill="#FFFFFF" opacity="0.75" />
      <path
        d={mood === 'cheer' ? 'M43.5 55 Q48 59 52.5 55' : 'M44.5 55.5 Q48 58 51.5 55.5'}
        stroke="#292524"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Botaniczny szaliczek */}
      <path
        d="M34 60 Q48 65 62 60 L60 64 Q48 69 36 64 Z"
        fill="#154734"
      />
      <path d="M53 63 L57 71 L51 71.5 L49 64 Z" fill="#154734" />

      {/* Łapki górne i rekwizyt */}
      {mood === 'cheer' ? (
        <g>
          <path d="M32 62 L23 51" stroke="#FDF6E7" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="22.5" cy="50.5" r="2.8" fill="#A68265" />
          <path d="M64 62 L73 51" stroke="#FDF6E7" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="73.5" cy="50.5" r="2.8" fill="#A68265" />
        </g>
      ) : (
        <g>
          <path d="M33 65 L27 69" stroke="#FDF6E7" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="26.5" cy="69.5" r="2.6" fill="#A68265" />
          <path d="M63 65 L69 68" stroke="#FDF6E7" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="69.5" cy="68.5" r="2.6" fill="#A68265" />
        </g>
      )}

      {/* Listek biologiczny (idle) lub mini fiszka (study) */}
      {mood === 'idle' && (
        <g transform="translate(69, 57) rotate(-14)">
          <path d="M0 10 C1 3 7 0 12 1 C11 7 6 11 0 10 Z" fill="#154734" />
          <path d="M0 10 L9 3" stroke="#9AD5B8" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      )}
      {mood === 'study' && (
        <g transform="translate(68, 58) rotate(8)">
          <rect width="16" height="12" rx="2.5" fill="#FFFFFF" stroke="#154734" strokeWidth="1.4" />
          <line x1="3.5" y1="4.5" x2="12.5" y2="4.5" stroke="#154734" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="3.5" y1="8" x2="9.5" y2="8" stroke="#5C5E58" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      )}

      {/* Naturalne brązowe łapki na dole */}
      <ellipse cx="38" cy="79" rx="5.5" ry="3.2" fill="#856146" />
      <ellipse cx="58" cy="79" rx="5.5" ry="3.2" fill="#856146" />
    </svg>
  );
}
