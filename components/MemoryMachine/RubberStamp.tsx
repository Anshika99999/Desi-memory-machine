'use client';

import React from 'react';

interface RubberStampProps {
  text: string;
  color?: 'sindoor' | 'deepblue' | 'peacock' | 'ink' | 'marigold';
  rotation?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  subtext?: string;
}

export default function RubberStamp({
  text,
  color = 'sindoor',
  rotation = -6,
  size = 'md',
  className = '',
  subtext,
}: RubberStampProps) {
  const colorMap = {
    sindoor: 'border-[#d52c32] text-[#d52c32]',
    deepblue: 'border-[#263d68] text-[#263d68]',
    peacock: 'border-[#176a78] text-[#176a78]',
    ink: 'border-[#171512] text-[#171512]',
    marigold: 'border-[#f29b24] text-[#f29b24]',
  };

  const sizeMap = {
    sm: 'px-2 py-0.5 text-[10px] border-[1.5px]',
    md: 'px-3 py-1 text-xs border-2',
    lg: 'px-4 py-1.5 text-sm border-[2.5px]',
  };

  return (
    <div
      className={`inline-block select-none font-bebas tracking-widest text-center rubber-stamp font-bold uppercase transition-transform hover:scale-105 ${colorMap[color]} ${sizeMap[size]} ${className}`}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <div>{text}</div>
      {subtext && <div className="text-[8px] tracking-normal font-typewriter opacity-85 -mt-0.5">{subtext}</div>}
    </div>
  );
}
