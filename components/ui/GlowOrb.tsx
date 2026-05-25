"use client";

interface GlowOrbProps {
  style?: React.CSSProperties;
}

export function GlowOrb({ style }: GlowOrbProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute rounded-full pointer-events-none z-0"
      style={{
        filter: "blur(80px)",
        ...style,
      }}
    />
  );
}
