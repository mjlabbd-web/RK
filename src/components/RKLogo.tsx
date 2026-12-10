import React from 'react';

interface RKLogoProps {
  size?: 'sm' | 'md' | 'hero';
  showOuterCrown?: boolean;
  className?: string;
}

export const RKLogo: React.FC<RKLogoProps> = ({
  size = 'hero',
  showOuterCrown = false,
  className = '',
}) => {
  const dimensions =
    size === 'sm'
      ? 'w-9 h-9'
      : size === 'md'
        ? 'w-14 h-14'
        : 'w-36 h-36 sm:w-44 sm:h-44';

  const uid = React.useId().replace(/:/g, '');

  return (
    <div className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}>
      {showOuterCrown && (
        <svg
          viewBox="0 0 180 62"
          className="w-36 sm:w-44 h-auto -mb-5 z-10 drop-shadow-[0_6px_18px_rgba(234,179,56,0.45)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`crownGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF0B3" />
              <stop offset="45%" stopColor="#EAB338" />
              <stop offset="100%" stopColor="#9A6408" />
            </linearGradient>
          </defs>
          <path
            d="M28 54 L14 18 L48 34 L90 8 L132 34 L166 18 L152 54 Z"
            fill={`url(#crownGrad-${uid})`}
            stroke="#FFF5CC"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="16" r="4" fill="#FFF3C4" />
          <circle cx="90" cy="6" r="5" fill="#FFF3C4" />
          <circle cx="166" cy="16" r="4" fill="#FFF3C4" />
          <path d="M31 54 Q90 46 149 54" stroke="#FFF0B3" strokeWidth="2" fill="none" opacity="0.6" />
        </svg>
      )}

      <svg
        viewBox="0 0 200 200"
        className={`${dimensions} drop-shadow-[0_12px_36px_rgba(234,179,56,0.24)]`}
        role="img"
        aria-label="RK Brand Official Live Emblem"
      >
        <defs>
          <linearGradient id={`goldRim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE89E" />
            <stop offset="35%" stopColor="#D99B26" />
            <stop offset="70%" stopColor="#FFF0B8" />
            <stop offset="100%" stopColor="#8F5D0A" />
          </linearGradient>
          <linearGradient id={`crimsonRing-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>
          <radialGradient id={`dialBg-${uid}`} cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#192229" />
            <stop offset="65%" stopColor="#090D10" />
            <stop offset="100%" stopColor="#040608" />
          </radialGradient>
          <linearGradient id={`kGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF3B5C" />
            <stop offset="100%" stopColor="#B91C1C" />
          </linearGradient>
          <linearGradient id={`innerCrown-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF3C4" />
            <stop offset="50%" stopColor="#EAB338" />
            <stop offset="100%" stopColor="#A16207" />
          </linearGradient>
        </defs>

        {/* Outer metallic gold bevel */}
        <circle cx="100" cy="100" r="95" fill={`url(#goldRim-${uid})`} />
        {/* Inner crimson metallic bezel */}
        <circle cx="100" cy="100" r="89" fill={`url(#crimsonRing-${uid})`} />
        {/* Thin silver hairline */}
        <circle cx="100" cy="100" r="83" fill="none" stroke="#E2E8F0" strokeWidth="1.5" opacity="0.7" />
        {/* Dark obsidian dial */}
        <circle cx="100" cy="100" r="81" fill={`url(#dialBg-${uid})`} />

        {/* Subtle inner crown emblem */}
        <g transform="translate(72, 26)">
          <path
            d="M8 26 L2 10 L17 18 L28 4 L39 18 L54 10 L48 26 Z"
            fill={`url(#innerCrown-${uid})`}
          />
          <circle cx="2" cy="9" r="2" fill="#FFF3C4" />
          <circle cx="28" cy="3" r="2.5" fill="#FFF3C4" />
          <circle cx="54" cy="9" r="2" fill="#FFF3C4" />
        </g>

        {/* Stylized R (Ivory White) */}
        <path
          d="M52 132 L68 68 L98 68 C113 68 120 76 117 89 C114 99 105 105 94 106 L108 132 L92 132 L80 107 L71 107 L65 132 Z M74 96 L92 96 C99 96 104 93 105 87 C106 81 102 78 95 78 L78 78 Z"
          fill="#F8FAFC"
        />

        {/* Stylized K (Crimson Red) */}
        <path
          d="M111 132 L127 68 L141 68 L134 95 L156 68 L173 68 L147 98 L163 132 L147 132 L135 104 L128 112 L123 132 Z"
          fill={`url(#kGrad-${uid})`}
        />

        {/* Bottom LIVE Banner */}
        <path
          d="M42 146 Q100 137 158 146 L146 168 Q100 179 54 168 Z"
          fill={`url(#crimsonRing-${uid})`}
          stroke="#F8FAFC"
          strokeWidth="1.4"
          strokeOpacity="0.65"
        />
        <text
          x="100"
          y="163"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="19"
          fontWeight="800"
          letterSpacing="3"
          fontFamily="Outfit, sans-serif"
        >
          LIVE
        </text>
      </svg>
    </div>
  );
};
