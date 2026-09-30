'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { sound } from '@/lib/soundEngine';

interface StickerProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  rotation?: number;
  className?: string;
  caption?: string;
  onClick?: () => void;
  interactive?: boolean;
}

export default function Sticker({
  src,
  alt,
  width = 90,
  height = 90,
  rotation = 0,
  className = '',
  caption,
  onClick,
  interactive = true,
}: StickerProps) {
  const [isWobbling, setIsWobbling] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (!interactive) return;
    e.stopPropagation();
    sound.playPaper();
    setIsWobbling(true);
    setTimeout(() => setIsWobbling(false), 400);
    onClick?.();
  };

  const handleMouseEnter = () => {
    if (interactive) {
      sound.playPaper();
    }
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onClick) {
          e.preventDefault();
          handleClick(e as unknown as React.MouseEvent);
        }
      }}
      className={`group relative inline-block select-none transition-transform duration-200 ${
        interactive ? 'cursor-pointer hover:scale-108 active:scale-95' : ''
      } ${isWobbling ? 'animate-bounce' : ''} ${className}`}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <div className="relative shadow-sticker group-hover:shadow-sticker-hover transition-all duration-200">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="object-contain pointer-events-none drop-shadow-sm"
          unoptimized
        />
      </div>

      {caption && (
        <span
          aria-hidden="true"
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 font-kalam text-xs text-[#a51d25] font-bold bg-[#faf7ee] px-1.5 py-0.5 rounded shadow-sm border border-[#171512]/20 pointer-events-none z-30"
        >
          {caption}
        </span>
      )}
    </div>
  );
}
