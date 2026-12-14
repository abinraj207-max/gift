import type { Variants } from "framer-motion";

export const EASE_DIVINE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay,
      ease: EASE_DIVINE,
    },
  }),
};

export const divineRevealVariant: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1.05,
      delay,
      ease: EASE_DIVINE,
    },
  }),
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
  },
};

export const galleryCardVariant: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      delay: index * 0.12,
      ease: EASE_DIVINE,
    },
  }),
};

/**
 * Deterministic PRNG (Mulberry32) so ambient stars, petals, and particles
 * render identically during SSR and client hydration without mismatches.
 */
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
