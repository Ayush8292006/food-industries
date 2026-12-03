import React from 'react';

/**
 * Clean editorial SVG packaging mockups in DAN Agro brand colours.
 * Acts as a refined placeholder until the client supplies studio pack photography.
 */
export default function ProductPackMockup({
  type = 'pouch-stand',
  name = 'Staple Product',
  category = 'Food Pack',
  accentColor = '#E3A82B',
  packSize = '1 kg',
}) {
  const shortTitle = name.length > 22 ? `${name.slice(0, 20)}…` : name;

  if (type === 'box') {
    return (
      <svg
        viewBox="0 0 220 240"
        className="w-full h-full max-h-[210px] drop-shadow-[0_14px_22px_rgba(21,59,43,0.16)]"
        role="img"
        aria-label={`${name} box pack mockup`}
      >
        {/* Side 3D panel */}
        <path d="M168 38 L192 48 L192 204 L168 214 Z" fill="#0E291E" />
        {/* Top flap */}
        <path d="M44 38 L68 26 L192 48 L168 38 Z" fill="#1E503B" />
        {/* Front box face */}
        <rect x="44" y="38" width="124" height="176" rx="4" fill="#153B2B" />
        {/* Cream band */}
        <rect x="44" y="96" width="124" height="72" fill="#FAF5E6" />
        {/* Accent stripe */}
        <rect x="44" y="92" width="124" height="5" fill={accentColor} />
        <rect x="44" y="168" width="124" height="3" fill={accentColor} />
        {/* Top wordmark */}
        <text
          x="106"
          y="64"
          textAnchor="middle"
          fill="#FAF5E6"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="12"
          fontWeight="600"
          letterSpacing="1.6"
        >
          DAN AGRO
        </text>
        <text
          x="106"
          y="76"
          textAnchor="middle"
          fill="#E3A82B"
          fontFamily="DM Sans, sans-serif"
          fontSize="6.5"
          fontWeight="600"
          letterSpacing="2"
        >
          FOOD INDUSTRIES
        </text>
        {/* Product title */}
        <text
          x="106"
          y="124"
          textAnchor="middle"
          fill="#153B2B"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="10.5"
          fontWeight="600"
        >
          {shortTitle}
        </text>
        <text
          x="106"
          y="142"
          textAnchor="middle"
          fill="#5C4D40"
          fontFamily="DM Sans, sans-serif"
          fontSize="7.5"
          letterSpacing="1.1"
        >
          {category.toUpperCase()}
        </text>
        {/* Net weight pill */}
        <rect x="78" y="182" width="56" height="18" rx="9" fill="#E3A82B" />
        <text
          x="106"
          y="194"
          textAnchor="middle"
          fill="#153B2B"
          fontFamily="DM Sans, sans-serif"
          fontSize="8.5"
          fontWeight="700"
        >
          NET {packSize}
        </text>
      </svg>
    );
  }

  if (type === 'sack') {
    return (
      <svg
        viewBox="0 0 220 240"
        className="w-full h-full max-h-[210px] drop-shadow-[0_14px_22px_rgba(21,59,43,0.16)]"
        role="img"
        aria-label={`${name} bulk sack mockup`}
      >
        {/* Top stitched lip */}
        <path
          d="M52 30 Q110 22 168 30 L174 44 L46 44 Z"
          fill="#E2D4B0"
          stroke="#153B2B"
          strokeWidth="1.2"
        />
        <line
          x1="54"
          y1="37"
          x2="166"
          y2="37"
          stroke="#153B2B"
          strokeDasharray="4 3"
          strokeWidth="1.2"
        />
        {/* Woven sack body */}
        <path
          d="M46 44 C36 96 36 158 44 206 C46 214 56 218 110 218 C164 218 174 214 176 206 C184 158 184 96 174 44 Z"
          fill="#F0E6CC"
          stroke="#153B2B"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        {/* Forest pine printed header */}
        <path
          d="M45 64 L175 64 L177 110 L43 110 Z"
          fill="#153B2B"
        />
        <rect x="43" y="110" width="134" height="5" fill="#E3A82B" />
        {/* Brand */}
        <text
          x="110"
          y="85"
          textAnchor="middle"
          fill="#FAF5E6"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="13"
          fontWeight="600"
          letterSpacing="1.8"
        >
          DAN AGRO
        </text>
        <text
          x="110"
          y="99"
          textAnchor="middle"
          fill="#E3A82B"
          fontFamily="DM Sans, sans-serif"
          fontSize="6.5"
          fontWeight="600"
          letterSpacing="2"
        >
          BULK &amp; INSTITUTIONAL
        </text>
        {/* Product info */}
        <text
          x="110"
          y="144"
          textAnchor="middle"
          fill="#153B2B"
          fontFamily="Fraunces, Georgia, serif"
          fontSize="11"
          fontWeight="600"
        >
          {shortTitle}
        </text>
        <text
          x="110"
          y="162"
          textAnchor="middle"
          fill="#3F7D3A"
          fontFamily="DM Sans, sans-serif"
          fontSize="8"
          fontWeight="600"
          letterSpacing="1.2"
        >
          SORTEX CLEANED • GRADE A
        </text>
        {/* Weight badge */}
        <rect x="72" y="178" width="76" height="22" rx="4" fill="#153B2B" />
        <text
          x="110"
          y="192"
          textAnchor="middle"
          fill="#FAF5E6"
          fontFamily="DM Sans, sans-serif"
          fontSize="9"
          fontWeight="700"
        >
          {packSize}
        </text>
      </svg>
    );
  }

  // Default: Stand-up Pouch or Tall Pouch
  const isTall = type === 'pouch-tall';
  return (
    <svg
      viewBox="0 0 220 240"
      className="w-full h-full max-h-[210px] drop-shadow-[0_14px_22px_rgba(21,59,43,0.16)]"
      role="img"
      aria-label={`${name} pouch mockup`}
    >
      {/* Pouch silhouette */}
      <path
        d={
          isTall
            ? 'M52 24 L168 24 L176 206 Q176 218 162 218 L58 218 Q44 218 44 206 Z'
            : 'M46 34 L174 34 L182 202 Q182 216 166 216 L54 216 Q38 216 38 202 Z'
        }
        fill="#FAF5E6"
        stroke="#153B2B"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />
      {/* Top heat seal strip */}
      <rect
        x={isTall ? 52 : 46}
        y={isTall ? 24 : 34}
        width={isTall ? 116 : 128}
        height="14"
        fill="#E2D4B0"
      />
      <line
        x1={isTall ? 56 : 50}
        y1={isTall ? 44 : 54}
        x2={isTall ? 164 : 170}
        y2={isTall ? 44 : 54}
        stroke="#153B2B"
        strokeOpacity="0.25"
        strokeDasharray="3 3"
      />
      {/* Forest Pine upper label panel */}
      <path
        d={
          isTall
            ? 'M50 54 L170 54 L172 130 Q110 144 48 130 Z'
            : 'M44 62 L176 62 L178 134 Q110 148 42 134 Z'
        }
        fill="#153B2B"
      />
      {/* Gold curved accent */}
      <path
        d={
          isTall
            ? 'M48 130 Q110 144 172 130'
            : 'M42 134 Q110 148 178 134'
        }
        stroke={accentColor}
        strokeWidth="4"
        fill="none"
      />
      {/* Wheat emblem */}
      <circle cx="110" cy={isTall ? 75 : 82} r="10" fill={accentColor} fillOpacity="0.2" />
      <path
        d={isTall ? 'M110 68 V82 M110 72 L106 69 M110 72 L114 69 M110 76 L106 73 M110 76 L114 73' : 'M110 75 V89 M110 79 L106 76 M110 79 L114 76 M110 83 L106 80 M110 83 L114 80'}
        stroke="#E3A82B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Brand text */}
      <text
        x="110"
        y={isTall ? 102 : 109}
        textAnchor="middle"
        fill="#FAF5E6"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="12.5"
        fontWeight="600"
        letterSpacing="1.6"
      >
        DAN AGRO
      </text>
      <text
        x="110"
        y={isTall ? 114 : 121}
        textAnchor="middle"
        fill="#E3A82B"
        fontFamily="DM Sans, sans-serif"
        fontSize="6"
        fontWeight="600"
        letterSpacing="2"
      >
        FOOD INDUSTRIES
      </text>
      {/* Product title on cream base */}
      <text
        x="110"
        y="164"
        textAnchor="middle"
        fill="#153B2B"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="10.5"
        fontWeight="600"
      >
        {shortTitle}
      </text>
      <text
        x="110"
        y="179"
        textAnchor="middle"
        fill="#5C4D40"
        fontFamily="DM Sans, sans-serif"
        fontSize="7"
        letterSpacing="1"
      >
        FARM TO SHELF • HYGIENIC PACK
      </text>
      {/* Weight pill */}
      <rect x="78" y="190" width="64" height="17" rx="8.5" fill={accentColor} />
      <text
        x="110"
        y="201.5"
        textAnchor="middle"
        fill={accentColor === '#C8452B' || accentColor === '#153B2B' || accentColor === '#3F7D3A' ? '#FAF5E6' : '#153B2B'}
        fontFamily="DM Sans, sans-serif"
        fontSize="8"
        fontWeight="700"
      >
        NET {packSize}
      </text>
    </svg>
  );
}
