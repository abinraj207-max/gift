"use client";

import type { CSSProperties } from "react";
import { createSeededRandom } from "@/lib/animations";

interface StarItem {
  id: number;
  left: string;
  top: string;
  size: number;
  dur: string;
  delay: string;
  color: string;
}

interface ParticleItem {
  id: number;
  left: string;
  top: string;
  size: number;
  dur: string;
  delay: string;
  driftX: string;
  driftY: string;
  color: string;
}

function generateStars(count: number, seed: number): StarItem[] {
  const rand = createSeededRandom(seed);
  const palette = ["#FBF6EC", "#F5C451", "#BAE6FD", "#E9D5FF"];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(rand() * 100).toFixed(2)}%`,
    top: `${(rand() * 100).toFixed(2)}%`,
    size: Number((1.2 + rand() * 2.2).toFixed(2)),
    dur: `${(2.8 + rand() * 4.2).toFixed(2)}s`,
    delay: `${(rand() * 5).toFixed(2)}s`,
    color: palette[Math.floor(rand() * palette.length)],
  }));
}

function generateParticles(count: number, seed: number): ParticleItem[] {
  const rand = createSeededRandom(seed);
  const palette = [
    "rgba(245, 196, 81, 0.78)",
    "rgba(20, 184, 166, 0.55)",
    "rgba(253, 230, 138, 0.65)",
  ];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(rand() * 100).toFixed(2)}%`,
    top: `${(35 + rand() * 65).toFixed(2)}%`,
    size: Number((2.5 + rand() * 4).toFixed(2)),
    dur: `${(7 + rand() * 7).toFixed(2)}s`,
    delay: `${(rand() * 8).toFixed(2)}s`,
    driftX: `${Math.round((rand() - 0.5) * 70)}px`,
    driftY: `${Math.round(-70 - rand() * 90)}px`,
    color: palette[Math.floor(rand() * palette.length)],
  }));
}

const DEFAULT_STARS = generateStars(68, 108108);
const DEFAULT_PARTICLES = generateParticles(22, 424242);

interface StarfieldCanvasProps {
  className?: string;
  density?: "normal" | "dense";
}

export function StarfieldCanvas({
  className = "",
  density = "normal",
}: StarfieldCanvasProps) {
  const stars = density === "dense" ? DEFAULT_STARS : DEFAULT_STARS.slice(0, 46);
  const particles =
    density === "dense" ? DEFAULT_PARTICLES : DEFAULT_PARTICLES.slice(0, 14);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Twinkling star layer */}
      {stars.map((star) => (
        <span
          key={`star-${star.id}`}
          className="animate-star-twinkle absolute rounded-full"
          style={
            {
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
              "--dur": star.dur,
              "--delay": star.delay,
            } as CSSProperties
          }
        />
      ))}

      {/* Soft floating golden/peacock fireflies */}
      {particles.map((particle) => (
        <span
          key={`particle-${particle.id}`}
          className="animate-particle-float absolute rounded-full blur-[0.4px]"
          style={
            {
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              boxShadow: `0 0 ${particle.size * 4}px ${particle.color}`,
              "--dur": particle.dur,
              "--delay": particle.delay,
              "--drift-x": particle.driftX,
              "--drift-y": particle.driftY,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
