'use client';

import React from 'react';

interface TapeScrapProps {
  className?: string;
  width?: string;
  height?: string;
  angle?: number;
  opacity?: number;
}

export default function TapeScrap({
  className = '',
  width = 'w-16',
  height = 'h-5',
  angle = -3,
  opacity = 0.8,
}: TapeScrapProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 ${width} ${height} tape-strip ${className}`}
      style={{
        transform: `rotate(${angle}deg)`,
        opacity,
      }}
    />
  );
}
