"use client";

import type { CSSProperties } from "react";
import { createSeededRandom } from "@/lib/animations";

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  dur: string;
  delay: string;
  swayX: string;
  kind: "lotus" | "jasmine" | "marigold";
}

function buildPetals(count: number, seed: number): PetalSpec[] {
  const rand = createSeededRandom(seed);
  const kinds: PetalSpec["kind"][] = ["lotus", "jasmine", "lotus", "marigold"];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(4 + rand() * 92).toFixed(2)}%`,
    size: Number((12 + rand() * 11).toFixed(1)),
    dur: `${(12 + rand() * 9).toFixed(2)}s`,
    delay: `${(rand() * 11).toFixed(2)}s`,
    swayX: `${Math.round((rand() - 0.5) * 85)}px`,
    kind: kinds[i % kinds.length],
  }));
}

const PETALS = buildPetals(16, 777333);

interface FloatingPetalsProps {
  count?: number;
  className?: string;
}

export function FloatingPetals({ count = 12, className = "" }: FloatingPetalsProps) {
  const visiblePetals = PETALS.slice(0, count);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {visiblePetals.map((petal) => {
        const fill =
          petal.kind === "lotus"
            ? "#F4A8B8"
            : petal.kind === "marigold"
              ? "#F5C451"
              : "#FBF6EC";

        return (
          <span
            key={petal.id}
            className="animate-petal-fall absolute -top-8 opacity-0"
            style={
              {
                left: petal.left,
                width: `${petal.size}px`,
                height: `${petal.size * 1.3}px`,
                "--dur": petal.dur,
                "--delay": petal.delay,
                "--sway-x": petal.swayX,
              } as CSSProperties
            }
          >
            <svg viewBox="0 0 24 32" className="h-full w-full drop-shadow-[0_0_6px_rgba(245,196,81,0.28)]">
              <path
                d="M12 1C17 7 21 15 19 23C17.5 28 14.5 31 12 31C9.5 31 6.5 28 5 23C3 15 7 7 12 1Z"
                fill={fill}
                fillOpacity={petal.kind === "jasmine" ? 0.78 : 0.72}
              />
              <path
                d="M12 5C12.5 13 12.5 22 12 29"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
