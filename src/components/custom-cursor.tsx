'use client';

import { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

export default function CustomCursor({ isLoading = false }: { isLoading?: boolean }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const updatePosition = useCallback((e: MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseDown = useCallback(() => setIsClicked(true), []);
  const handleMouseUp = useCallback(() => setIsClicked(false), []);

  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('button') || 
      target.closest('a') || 
      target.closest('[role="button"]') ||
      target.closest('input') ||
      target.closest('textarea') ||
      (target.style && target.style.cursor === 'pointer')
    ) {
      setIsHovering(true);
    } else {
      setIsHovering(false);
    }
  }, []);

  useEffect(() => {
    setIsMounted(true);
    
    window.addEventListener('mousemove', updatePosition, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [updatePosition, handleMouseDown, handleMouseUp, handleMouseOver]);

  if (!isMounted) return null;

  return (
    <>
      <div
        className={cn('cursor-dot', { 'clicking': isClicked })}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      ></div>
      <div
        className={cn('cursor-outline', { 
          'hovering': isHovering,
          'clicking': isClicked,
          'loading': isLoading
        })}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      ></div>
    </>
  );
}