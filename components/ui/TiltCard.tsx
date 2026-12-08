"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "violet" | "indigo" | "cyan";
  delay?: number;
  tiltMax?: number;
}

const glowPalette = {
  violet: "rgba(137, 87, 255, 0.22)",
  indigo: "rgba(101, 85, 232, 0.22)",
  cyan: "rgba(57, 189, 248, 0.2)",
};

/**
 * Interactive glass card with subtle 3D perspective tilt and cursor-reactive edge/surface glow.
 * Automatically disables tilt on touch devices and respects prefers-reduced-motion.
 */
export default function TiltCard({
  children,
  className,
  glowColor = "violet",
  delay = 0,
  tiltMax = 4.5,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const spotBg = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${glowPalette[glowColor]}, transparent 70%)`;
  const borderBg = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(137, 87, 255, 0.55), rgba(57, 189, 248, 0.25) 45%, transparent 72%)`;

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanTilt(finePointer && !reducedMotion);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    rawRotateX.set(-py * tiltMax * 2);
    rawRotateY.set(px * tiltMax * 2);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => canTilt && setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={
        canTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className={cn(
        "relative overflow-hidden glass rounded-2xl transition-[border-color,box-shadow] duration-300",
        isHovered && "border-[rgba(137,87,255,0.42)] shadow-[0_14px_40px_-14px_rgba(137,87,255,0.28)]",
        className
      )}
    >
      {/* Illuminated border spotlight */}
      {canTilt && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: borderBg,
            padding: "1px",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      )}

      {/* Subtle internal cursor surface glow */}
      {canTilt && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: spotBg,
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
