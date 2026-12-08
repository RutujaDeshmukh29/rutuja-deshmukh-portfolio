"use client";

import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

/**
 * Global cursor-reactive lighting and subtle ambient depth shift in Sky Blue & Silver.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export default function CursorSystem() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const spotX = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.4 });
  const spotY = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.4 });

  const bgShiftX = useSpring(normX, { stiffness: 60, damping: 25 });
  const bgShiftY = useSpring(normY, { stiffness: 60, damping: 25 });

  const spotlightBg = useMotionTemplate`radial-gradient(620px circle at ${spotX}px ${spotY}px, rgba(56, 189, 248, 0.11), rgba(226, 232, 240, 0.045) 42%, transparent 72%)`;

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      normX.set((e.clientX / window.innerWidth - 0.5) * 28);
      normY.set((e.clientY / window.innerHeight - 0.5) * 28);
      if (!visible) setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [normX, normY, rawX, rawY, visible]);

  if (!enabled) return null;

  return (
    <>
      {/* Subtle ambient silver & sky-blue nebula layer shifting gently with cursor */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        style={{ x: bgShiftX, y: bgShiftY }}
      >
        <div
          className="absolute -top-48 left-1/4 w-[720px] h-[520px] rounded-full blur-[150px]"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.1), transparent 70%)" }}
        />
        <div
          className="absolute bottom-[-160px] right-1/5 w-[640px] h-[480px] rounded-full blur-[150px]"
          style={{ background: "radial-gradient(circle, rgba(203,213,225,0.07), transparent 70%)" }}
        />
      </motion.div>

      {/* Global radial spotlight following cursor */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[1] transition-opacity duration-500"
        style={{
          background: spotlightBg,
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
