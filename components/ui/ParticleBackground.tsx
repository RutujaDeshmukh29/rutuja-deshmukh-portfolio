"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseOpacity: number;
  color: string;
}

/**
 * Minimal star-field & neural mesh background.
 * Particles drift subtly and respond to cursor proximity on fine-pointer devices.
 */
export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 32 : 68;

    const palette = [
      "rgba(137,87,255,",
      "rgba(101,85,232,",
      "rgba(57,189,248,",
      "rgba(245,244,250,",
    ];

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: Math.random() * 1.5 + 0.5,
      baseOpacity: Math.random() * 0.45 + 0.15,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    const cursor = { x: -9999, y: -9999 };
    const onMove = (e: MouseEvent) => {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
    };
    const onLeave = () => {
      cursor.x = -9999;
      cursor.y = -9999;
    };

    if (isFinePointer && !reducedMotion) {
      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);
    }

    let animId = 0;

    const renderFrame = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      // Subtle star-to-star & cursor-proximity tethers
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const cdx = cursor.x - p.x;
        const cdy = cursor.y - p.y;
        const cDist = Math.hypot(cdx, cdy);

        if (isFinePointer && !reducedMotion && cDist < 170) {
          const proximity = 1 - cDist / 170;
          // Gentle attraction toward cursor field
          p.x += cdx * 0.0025 * proximity;
          p.y += cdy * 0.0025 * proximity;

          ctx.beginPath();
          ctx.strokeStyle = `rgba(137, 87, 255, ${0.18 * proximity})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(cursor.x, cursor.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(150, 125, 255, ${0.055 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        const boost = isFinePointer && cDist < 160 ? (1 - cDist / 160) * 0.45 : 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + boost * 0.9, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.min(p.baseOpacity + boost, 0.9)})`;
        ctx.fill();

        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }
      }

      if (!reducedMotion && !document.hidden) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    const onVisibility = () => {
      if (!document.hidden && !reducedMotion) {
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(renderFrame);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
    />
  );
}
