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
  const [isHovered, setIsHovered] = useState(false);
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
      setIsHovered(true);
      sound.playPaper();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onClick) {
          e.preventDefault();
          handleClick(e as unknown as React.MouseEvent);
        }
      }}
      className={`group relative inline-block select-none ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      style={{
        transform: `rotate(${rotation}deg) scale(${isHovered ? 1.08 : isWobbling ? 0.95 : 1})`,
        transition: 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)',
      }}
    >
      {/*
        The white die-cut border is achieved via a layered drop-shadow:
        1. A tight white glow = the clean white ring (3–4px)
        2. A soft dark shadow = depth / lift
        On hover the shadow deepens to exaggerate the lift.
      */}
      <div
        style={{
          filter: isHovered
            ? `
              drop-shadow(0 0 3.5px #ffffff)
              drop-shadow(0 0 7px #ffffff)
              drop-shadow(0 6px 14px rgba(23,21,18,0.40))
              drop-shadow(0 12px 24px rgba(23,21,18,0.25))
            `
            : `
              drop-shadow(0 0 3px #ffffff)
              drop-shadow(0 0 6px #ffffff)
              drop-shadow(0 3px 8px rgba(23,21,18,0.30))
              drop-shadow(0 6px 14px rgba(23,21,18,0.18))
            `,
          transition: 'filter 0.2s ease',
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="object-contain pointer-events-none block"
          style={{
            imageRendering: 'crisp-edges',
            WebkitImageRendering: '-webkit-optimize-contrast',
          } as React.CSSProperties}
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
