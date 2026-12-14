"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { birthdayConfig } from "@birthday-config";
import { EASE_DIVINE, fadeUpVariant } from "@/lib/animations";
import { PeacockFeatherSvg } from "@/components/ambient/PeacockFeatherSvg";
import { StarfieldCanvas } from "@/components/ambient/StarfieldCanvas";

const ORBIT_PARTICLES = [
  { angle: 0, radius: 135, size: 5, dur: 11 },
  { angle: 55, radius: 158, size: 3.5, dur: 14 },
  { angle: 115, radius: 142, size: 4.5, dur: 12 },
  { angle: 185, radius: 162, size: 4, dur: 15 },
  { angle: 245, radius: 138, size: 5, dur: 10.5 },
  { angle: 305, radius: 152, size: 3.5, dur: 13 },
];

export function Screen4SpecialBlessing() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-driven rotation, gentle scale, and background transition
  const featherRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-24, 6, 30]);
  const featherScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.86, 1.06, 0.92]);
  const bgEmeraldOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.9, 0.15]);
  const haloRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section
      ref={sectionRef}
      id="blessing"
      aria-label="A Special Blessing"
      className="relative flex min-h-[115dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#050917] px-5 py-24 sm:px-8"
    >
      {/* Smooth scroll-driven peacock emerald & royal indigo background transition */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: bgEmeraldOpacity }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(14,124,107,0.34)_0%,_rgba(12,28,66,0.58)_48%,_#050917_90%)]"
      />

      <StarfieldCanvas density="normal" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          custom={0.1}
          className="mb-8 text-center text-xs font-medium tracking-[0.28em] text-[#F5C451]/90 uppercase"
        >
          {birthdayConfig.specialBlessing.eyebrow}
        </motion.p>

        {/* Scroll-animated Peacock Feather with Orbiting Golden Particles */}
        <div className="relative mb-10 flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
          {/* Rotating subtle sacred geometry ring */}
          <motion.div
            aria-hidden="true"
            style={{ rotate: haloRotate }}
            className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-[#F5C451]/25"
          />

          <div
            aria-hidden="true"
            className="animate-divine-halo pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle,_rgba(20,184,166,0.28)_0%,_rgba(245,196,81,0.16)_52%,_transparent_75%)] blur-xl"
          />

          {/* Golden particles floating around the feather */}
          {ORBIT_PARTICLES.map((p, idx) => {
            const rad = (p.angle * Math.PI) / 180;
            const x = Math.round(Math.cos(rad) * p.radius);
            const y = Math.round(Math.sin(rad) * p.radius);
            return (
              <motion.span
                key={idx}
                aria-hidden="true"
                initial={{ x, y, opacity: 0.35 }}
                animate={{
                  x: [x, x + (idx % 2 === 0 ? 12 : -12), x],
                  y: [y, y - 16, y],
                  opacity: [0.35, 0.95, 0.35],
                  scale: [0.9, 1.25, 0.9],
                }}
                transition={{
                  duration: p.dur * 0.45,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.4,
                }}
                style={{ width: p.size, height: p.size }}
                className="pointer-events-none absolute rounded-full bg-[#F5C451] shadow-[0_0_12px_rgba(245,196,81,0.9)]"
              />
            );
          })}

          <motion.div
            style={{ rotate: featherRotate, scale: featherScale }}
            className="relative z-10 will-change-transform"
          >
            <PeacockFeatherSvg className="h-64 w-44 drop-shadow-[0_0_32px_rgba(20,184,166,0.38)] sm:h-72 sm:w-52" />
          </motion.div>
        </div>

        {/* Ornate Decorative Border Card with Blessing Lines */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, ease: EASE_DIVINE }}
          className="relative w-full max-w-2xl rounded-3xl border border-[#F5C451]/35 bg-[#071128]/75 p-2 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-3"
        >
          {/* Inner double filigree border */}
          <div className="relative rounded-2xl border border-[#14B8A6]/35 px-6 py-10 text-center sm:px-12 sm:py-14">
            {/* Corner ornaments */}
            <span
              aria-hidden="true"
              className="absolute top-3 left-3 h-4 w-4 border-t border-l border-[#F5C451]/75"
            />
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 h-4 w-4 border-t border-r border-[#F5C451]/75"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#F5C451]/75"
            />
            <span
              aria-hidden="true"
              className="absolute right-3 bottom-3 h-4 w-4 border-r border-b border-[#F5C451]/75"
            />

            {/* Top lotus divider */}
            <div aria-hidden="true" className="mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#F5C451]/60" />
              <span className="text-sm text-[#F5C451]">✦</span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#F5C451]/60" />
            </div>

            <div className="space-y-3 font-serif text-2xl leading-relaxed font-medium text-[#FBF6EC] sm:text-3xl md:text-[2rem]">
              {birthdayConfig.specialBlessing.lines.map((line, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.15 + index * 0.18,
                    ease: EASE_DIVINE,
                  }}
                  className={
                    index === birthdayConfig.specialBlessing.lines.length - 1
                      ? "text-glow-gold pt-1 text-[#FDE68A] italic"
                      : ""
                  }
                >
                  {line}
                </motion.p>
              ))}
            </div>

            {/* Bottom lotus divider */}
            <div aria-hidden="true" className="mt-7 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#14B8A6]/60" />
              <span className="text-xs text-[#14B8A6]">🦚</span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#14B8A6]/60" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
