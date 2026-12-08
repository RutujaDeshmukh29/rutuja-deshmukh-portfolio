"use client";

import TiltCard from "./TiltCard";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "blue" | "purple" | "cyan" | "gold";
  delay?: number;
}

const colorAdapter: Record<NonNullable<GlowCardProps["glowColor"]>, "violet" | "indigo" | "cyan"> = {
  blue: "indigo",
  purple: "violet",
  cyan: "cyan",
  gold: "violet",
};

export default function GlowCard({
  children,
  className,
  glowColor = "purple",
  delay = 0,
}: GlowCardProps) {
  return (
    <TiltCard glowColor={colorAdapter[glowColor]} delay={delay} className={className}>
      {children}
    </TiltCard>
  );
}
