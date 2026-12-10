import React from 'react';

interface Candle {
  x: number;
  wickTop: number;
  wickBottom: number;
  bodyTop: number;
  bodyHeight: number;
  bullish: boolean;
}

const LEFT_CANDLES: Candle[] = [
  { x: 60, wickTop: 185, wickBottom: 255, bodyTop: 200, bodyHeight: 36, bullish: true },
  { x: 105, wickTop: 195, wickBottom: 270, bodyTop: 212, bodyHeight: 42, bullish: false },
  { x: 150, wickTop: 170, wickBottom: 245, bodyTop: 185, bodyHeight: 40, bullish: true },
  { x: 195, wickTop: 182, wickBottom: 262, bodyTop: 202, bodyHeight: 38, bullish: false },
  { x: 240, wickTop: 165, wickBottom: 238, bodyTop: 178, bodyHeight: 35, bullish: true },
  { x: 285, wickTop: 190, wickBottom: 258, bodyTop: 208, bodyHeight: 34, bullish: false },
  { x: 330, wickTop: 168, wickBottom: 236, bodyTop: 182, bodyHeight: 32, bullish: true },
];

const RIGHT_CANDLES: Candle[] = [
  { x: 1070, wickTop: 180, wickBottom: 248, bodyTop: 198, bodyHeight: 34, bullish: false },
  { x: 1115, wickTop: 162, wickBottom: 235, bodyTop: 178, bodyHeight: 38, bullish: true },
  { x: 1160, wickTop: 172, wickBottom: 240, bodyTop: 188, bodyHeight: 34, bullish: false },
  { x: 1205, wickTop: 148, wickBottom: 222, bodyTop: 162, bodyHeight: 42, bullish: true },
  { x: 1250, wickTop: 132, wickBottom: 208, bodyTop: 146, bodyHeight: 44, bullish: true },
  { x: 1295, wickTop: 118, wickBottom: 192, bodyTop: 130, bodyHeight: 40, bullish: true },
  { x: 1340, wickTop: 100, wickBottom: 175, bodyTop: 112, bodyHeight: 42, bullish: true },
];

export const CandlestickBackdrop: React.FC = () => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Unique Obsidian-Emerald & Sovereign Gold atmospheric illumination */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 48% at 50% 18%, rgba(16, 185, 129, 0.14) 0%, rgba(212, 167, 58, 0.08) 42%, rgba(5, 10, 13, 0) 100%)',
        }}
      />

      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(212, 167, 58, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.35) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black 30%, transparent 100%)',
        }}
      />

      {/* Vector candlesticks & upward breakout arrow */}
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMin slice"
        className="absolute top-6 left-0 w-full h-[360px] opacity-80"
      >
        <defs>
          <linearGradient id="horizonArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(16, 185, 129, 0)" />
            <stop offset="25%" stopColor="rgba(16, 185, 129, 0.55)" />
            <stop offset="50%" stopColor="rgba(234, 179, 56, 0.85)" />
            <stop offset="75%" stopColor="rgba(16, 185, 129, 0.55)" />
            <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
          </linearGradient>
        </defs>

        {[...LEFT_CANDLES, ...RIGHT_CANDLES].map((c, idx) => {
          const fill = c.bullish ? '#10B981' : '#EF4444';
          return (
            <g key={idx} opacity={0.48}>
              <line
                x1={c.x}
                y1={c.wickTop}
                x2={c.x}
                y2={c.wickBottom}
                stroke={fill}
                strokeWidth="2"
              />
              <rect
                x={c.x - 7}
                y={c.bodyTop}
                width="14"
                height={c.bodyHeight}
                rx="2"
                fill={fill}
              />
            </g>
          );
        })}

        {/* Ascending breakout arrow on right flank */}
        <path
          d="M1260 155 L1320 112 L1365 76"
          fill="none"
          stroke="#10B981"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <polygon points="1374,69 1353,73 1364,88" fill="#10B981" opacity="0.85" />

        {/* Signature curved globe horizon arc */}
        <path
          d="M 40 345 Q 720 205 1400 345"
          fill="none"
          stroke="url(#horizonArc)"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
};
