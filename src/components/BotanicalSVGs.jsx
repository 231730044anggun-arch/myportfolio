import React from 'react';

/**
 * Lightweight top botanical header trellis / garland trim
 * Inspired by vintage garden greenhouse balconies & botanical scrapbooks.
 */
export function BotanicalHeaderTrim() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden select-none opacity-85"
    >
      <svg
        viewBox="0 0 1440 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-11 sm:h-14 md:h-16 object-cover"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="trellisFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCE8D5" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#FAF8F2" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FAF8F2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="1440" height="76" fill="url(#trellisFade)" />
        {/* Delicate scalloped balustrade & botanical vines */}
        <path
          d="M0 18 Q60 44 120 18 T240 18 T360 18 T480 18 T600 18 T720 18 T840 18 T960 18 T1080 18 T1200 18 T1320 18 T1440 18"
          stroke="#9BB58E"
          strokeWidth="1.6"
          strokeOpacity="0.55"
          fill="none"
        />
        <path
          d="M0 8 Q90 36 180 8 T360 8 T540 8 T720 8 T900 8 T1080 8 T1260 8 T1440 8"
          stroke="#D86FA3"
          strokeWidth="1.1"
          strokeOpacity="0.35"
          fill="none"
        />
        {/* Leaf clusters along top border */}
        {[90, 270, 450, 630, 810, 990, 1170, 1350].map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, ${i % 2 === 0 ? 18 : 22})`}>
            <ellipse
              cx="-12"
              cy="4"
              rx="10"
              ry="4.5"
              transform="rotate(-24 -12 4)"
              fill="#9BB58E"
              fillOpacity="0.55"
            />
            <ellipse
              cx="12"
              cy="4"
              rx="10"
              ry="4.5"
              transform="rotate(24 12 4)"
              fill="#9BB58E"
              fillOpacity="0.55"
            />
            <circle cx="0" cy="4" r="5" fill="#F4B8D0" fillOpacity="0.75" />
            <circle cx="0" cy="4" r="2" fill="#FAF8F2" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Delicate coquette ribbon bow SVG
 */
export function CoquetteRibbonSVG({ className = 'w-20 h-14' }) {
  return (
    <svg
      viewBox="0 0 120 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ribbonGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDEBF3" />
          <stop offset="55%" stopColor="#F4B8D0" />
          <stop offset="100%" stopColor="#D86FA3" />
        </linearGradient>
      </defs>
      {/* Left & Right Ribbon Tails */}
      <path
        d="M55 34 C44 48 33 60 22 70 C28 69 36 66 42 68 C48 58 53 45 58 37 Z"
        fill="url(#ribbonGrad)"
        stroke="#D86FA3"
        strokeWidth="1.4"
      />
      <path
        d="M65 34 C76 48 87 60 98 70 C92 69 84 66 78 68 C72 58 67 45 62 37 Z"
        fill="url(#ribbonGrad)"
        stroke="#D86FA3"
        strokeWidth="1.4"
      />
      {/* Left Loop */}
      <path
        d="M56 30 C42 10 14 8 10 26 C8 40 36 44 56 34 Z"
        fill="url(#ribbonGrad)"
        stroke="#D86FA3"
        strokeWidth="1.5"
      />
      <path
        d="M50 30 C39 19 23 19 20 27"
        stroke="#FAF8F2"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Right Loop */}
      <path
        d="M64 30 C78 10 106 8 110 26 C112 40 84 44 64 34 Z"
        fill="url(#ribbonGrad)"
        stroke="#D86FA3"
        strokeWidth="1.5"
      />
      <path
        d="M70 30 C81 19 97 19 100 27"
        stroke="#FAF8F2"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Center Knot */}
      <rect
        x="52"
        y="24"
        width="16"
        height="15"
        rx="7"
        fill="#F4B8D0"
        stroke="#D86FA3"
        strokeWidth="1.5"
      />
      <circle cx="60" cy="31" r="2.5" fill="#FDEBF3" />
    </svg>
  );
}

/**
 * Lightweight soft pink lily SVG (replaces heavy raster flowers)
 */
export function PinkLilySVG({ className = 'w-24 h-24' }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="lilyPetal" cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#FAF8F2" />
          <stop offset="55%" stopColor="#FDEBF3" />
          <stop offset="85%" stopColor="#F4B8D0" />
          <stop offset="100%" stopColor="#D86FA3" />
        </radialGradient>
      </defs>
      {/* Sage Leaves behind */}
      <path
        d="M70 74 C40 94 20 110 14 126 C35 120 56 105 70 84 Z"
        fill="#9BB58E"
        fillOpacity="0.82"
      />
      <path
        d="M72 74 C102 92 122 108 128 124 C107 118 86 104 72 84 Z"
        fill="#DCE8D5"
        stroke="#9BB58E"
        strokeWidth="1"
      />
      {/* 6 Lily Petals */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 70 68)`}>
          <path
            d="M70 68 C58 46 56 22 70 10 C84 22 82 46 70 68 Z"
            fill="url(#lilyPetal)"
            stroke="#D86FA3"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
          <path
            d="M70 64 L70 22"
            stroke="#D86FA3"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>
      ))}
      {/* Center Pistil & Stamens */}
      <circle cx="70" cy="68" r="7" fill="#DCE8D5" />
      <circle cx="62" cy="59" r="2.2" fill="#D97706" fillOpacity="0.75" />
      <circle cx="78" cy="59" r="2.2" fill="#D97706" fillOpacity="0.75" />
      <circle cx="60" cy="72" r="2.2" fill="#D97706" fillOpacity="0.75" />
      <circle cx="80" cy="72" r="2.2" fill="#D97706" fillOpacity="0.75" />
      <circle cx="70" cy="80" r="2.2" fill="#D97706" fillOpacity="0.75" />
    </svg>
  );
}

/**
 * Tiny four-point sparkle star SVG
 */
export function SparkleSVG({ className = 'w-5 h-5', color = '#F4B8D0' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2 C12.8 8.2 15.8 11.2 22 12 C15.8 12.8 12.8 15.8 12 22 C11.2 15.8 8.2 12.8 2 12 C8.2 11.2 11.2 8.2 12 2 Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Decorative horizontal floral ceramic tile divider bar (inspired by Image 1)
 */
export function FloralTileDivider() {
  const tiles = [
    { bg: '#FDEBF3', border: '#F4B8D0', petal: '#D86FA3', center: '#9BB58E', kind: 'rosette' },
    { bg: '#E8F0E3', border: '#9BB58E', petal: '#2F4F38', center: '#F4B8D0', kind: 'diamond' },
    { bg: '#FAF8F2', border: '#D86FA3', petal: '#F4B8D0', center: '#D86FA3', kind: 'quatrefoil' },
    { bg: '#F4B8D0', border: '#D86FA3', petal: '#FAF8F2', center: '#2F4F38', kind: 'rosette' },
    { bg: '#DCE8D5', border: '#9BB58E', petal: '#D86FA3', center: '#FAF8F2', kind: 'diamond' },
    { bg: '#FDEBF3', border: '#9BB58E', petal: '#2F4F38', center: '#F4B8D0', kind: 'quatrefoil' },
  ];

  // Repeat 4 times across full width cleanly
  const rowTiles = [...tiles, ...tiles, ...tiles, ...tiles];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-y border-[#9BB58E]/35 bg-[#FAF8F2] py-1.5 select-none"
    >
      <div className="flex items-center justify-center gap-1.5 min-w-max mx-auto px-2">
        {rowTiles.map((tile, idx) => (
          <div
            key={idx}
            className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-md p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.8)]"
            style={{
              backgroundColor: tile.bg,
              border: `1.5px solid ${tile.border}`,
            }}
          >
            <svg viewBox="0 0 40 40" className="w-full h-full">
              <rect
                x="2"
                y="2"
                width="36"
                height="36"
                rx="4"
                fill="none"
                stroke={tile.border}
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              {tile.kind === 'rosette' && (
                <g transform="translate(20,20)">
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                    <ellipse
                      key={a}
                      cx="0"
                      cy="-8"
                      rx="3"
                      ry="5.5"
                      transform={`rotate(${a})`}
                      fill={tile.petal}
                      fillOpacity="0.82"
                    />
                  ))}
                  <circle r="4" fill={tile.center} />
                </g>
              )}
              {tile.kind === 'diamond' && (
                <g transform="translate(20,20)">
                  <path
                    d="M0 -13 L13 0 L0 13 L-13 0 Z"
                    fill="none"
                    stroke={tile.petal}
                    strokeWidth="1.5"
                    strokeOpacity="0.65"
                  />
                  {[0, 90, 180, 270].map((a) => (
                    <circle
                      key={a}
                      cx="0"
                      cy="-7"
                      r="3.2"
                      transform={`rotate(${a})`}
                      fill={tile.petal}
                      fillOpacity="0.78"
                    />
                  ))}
                  <circle r="3.5" fill={tile.center} />
                </g>
              )}
              {tile.kind === 'quatrefoil' && (
                <g transform="translate(20,20)">
                  {[0, 90, 180, 270].map((a) => (
                    <path
                      key={a}
                      d="M0 0 C5 -8 10 -8 0 -13 C-10 -8 -5 -8 0 0 Z"
                      transform={`rotate(${a})`}
                      fill={tile.petal}
                      fillOpacity="0.8"
                    />
                  ))}
                  <circle r="3.2" fill={tile.center} />
                </g>
              )}
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Lightweight Instagram icon SVG matching Lucide stroke aesthetic
 */
export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
