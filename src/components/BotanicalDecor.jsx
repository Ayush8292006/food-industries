import React from 'react';

/**
 * Subtle 6% opacity botanical line-art illustrations for section corners.
 * Pure vector, pointer-events-none, aria-hidden.
 */
export function CornerWheatArt({
  className = 'w-64 h-64',
  color = 'currentColor',
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none opacity-[0.06] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M36 220C74 176 118 122 184 36"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M184 36C188 54 178 72 162 80C156 62 166 44 184 36Z"
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d="M158 72C134 66 118 48 118 28C142 32 158 50 158 72Z"
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d="M158 72C182 78 202 68 214 52C190 48 168 56 158 72Z"
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d="M132 106C106 98 90 78 90 56C116 62 132 82 132 106Z"
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d="M132 106C158 114 180 104 194 86C168 82 144 90 132 106Z"
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d="M104 142C78 134 62 114 64 92C90 98 106 118 104 142Z"
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d="M104 142C130 150 154 140 168 122C142 118 118 126 104 142Z"
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d="M74 178C50 170 36 152 38 132C62 138 76 156 74 178Z"
        stroke={color}
        strokeWidth="1.6"
      />
      <path
        d="M74 178C98 186 122 178 136 160C112 156 88 164 74 178Z"
        stroke={color}
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function CornerLeafArt({
  className = 'w-60 h-60',
  color = 'currentColor',
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none opacity-[0.06] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M28 212C48 122 106 54 210 26C198 128 132 194 28 212Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M28 212L196 40"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M90 150C86 122 92 98 106 80"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M90 150C118 154 142 146 162 132"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M134 104C130 82 136 62 148 48"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M134 104C156 108 176 102 190 90"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
