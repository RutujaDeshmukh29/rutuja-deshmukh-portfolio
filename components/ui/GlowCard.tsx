"use client";

import TiltCard from "./TiltCard";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "blue" | "purple" | "cyan" | "gold";
  delay?: number;
}

const colorAdapter: Record<NonNullable<GlowCardProps["glowColor"]>, "sky" | "silver" | "ice"> = {
  blue: "sky",
  purple: "ice",
  cyan: "sky",
  gold: "silver",
};

export default function GlowCard({
  children,
  className,
  glowColor = "cyan",
  delay = 0,
}: GlowCardProps) {
  return (
    <TiltCard glowColor={colorAdapter[glowColor]} delay={delay} className={className}>
      {children}
    </TiltCard>
  );
}
