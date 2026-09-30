'use client';

import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    // Detect touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }
    setIsTouch(false);

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('button, a, input, [role="button"], .interactive-object, .sticker-item');
        setIsHovered(!!interactive);
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (isTouch || !isVisible) return null;

  return (
    <div
      className="fixed pointer-events-none z-[9999] transition-transform duration-75 ease-out"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: `translate(-50%, -50%) scale(${isHovered ? 1.35 : 1})`,
      }}
    >
      <div
        className={`relative flex items-center justify-center transition-all duration-150 ${
          isHovered
            ? 'w-9 h-9 rounded-full bg-[#f29b24]/90 border-2 border-[#171512] shadow-lg rotate-12'
            : 'w-5 h-5 rounded-full bg-[#d52c32]/85 border-2 border-[#faf7ee] shadow-md'
        }`}
      >
        {isHovered ? (
          <span className="text-[14px] leading-none select-none font-bold text-[#171512]">✨</span>
        ) : (
          <div className="w-1.5 h-1.5 rounded-full bg-[#faf7ee]" />
        )}
      </div>
    </div>
  );
}
