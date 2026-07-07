'use client';

import { useEffect, useRef } from 'react';

/**
 * CodeRain — a subtle "Matrix" style falling-code animation rendered on a
 * canvas. It is purely decorative and meant to sit behind hero content as a
 * background layer. Colors are read from the current theme (the `--primary`
 * CSS variable) so it adapts to both light and dark mode, and it honours the
 * user's reduced-motion preference.
 */
export default function CodeRain({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Respect users who prefer reduced motion — render nothing.
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    // Characters that read as "code": digits, symbols and a few letters.
    const glyphs =
      '01{}[]()<>/\\=+-*&|!?;:$#@abcdefghijklmnopqrstuvwxyz0123456789';
    const fontSize = 16;
    let columns = 0;
    let drops: number[] = [];

    // Read the theme's primary color so the rain matches the palette.
    const primary = getComputedStyle(document.documentElement)
      .getPropertyValue('--primary')
      .trim();
    const rainColor = primary ? `hsl(${primary})` : 'hsl(227, 82%, 38%)';

    const setup = () => {
      const parent = canvas.parentElement;
      const width = parent?.clientWidth ?? window.innerWidth;
      const height = parent?.clientHeight ?? window.innerHeight;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.ceil(width / fontSize);
      // Start each column at a random height so the rain is staggered.
      drops = Array.from({ length: columns }, () =>
        Math.floor((Math.random() * height) / fontSize)
      );
    };

    setup();

    let animationFrameId: number;
    let lastTime = 0;
    const frameInterval = 1000 / 20; // ~20fps: fluid but light on the CPU.

    const draw = (time: number) => {
      animationFrameId = requestAnimationFrame(draw);
      if (time - lastTime < frameInterval) return;
      lastTime = time;

      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);

      // Translucent fade creates the trailing tail behind each glyph.
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.clearRect(0, 0, width, height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // The leading glyph of each column is drawn bright white for the
        // classic Matrix "head", the rest use the theme color as a trail.
        if (Math.random() > 0.985) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = rainColor;
          ctx.globalAlpha = 0.45 + Math.random() * 0.4;
        }
        ctx.fillText(char, x, y);

        // Reset the drop to the top randomly once it falls off-screen.
        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      ctx.globalAlpha = 1;
    };

    animationFrameId = requestAnimationFrame(draw);

    const handleResize = () => setup();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}
