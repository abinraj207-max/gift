"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { birthdayConfig } from "@birthday-config";
import { divineRevealVariant, EASE_DIVINE, fadeUpVariant } from "@/lib/animations";
import { withBasePath } from "@/lib/paths";
import { FloatingPetals } from "@/components/ambient/FloatingPetals";
import { StarfieldCanvas } from "@/components/ambient/StarfieldCanvas";

interface Screen2KrishnaWorldProps {
  onContinue?: () => void;
}

export function Screen2KrishnaWorld({ onContinue }: Screen2KrishnaWorldProps) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section
      id="vrindavan"
      aria-label="Krishna's Divine World"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#040714] via-[#091432] to-[#050A1B] px-4 py-20 sm:px-8 md:py-24"
    >
      <StarfieldCanvas density="normal" />
      <FloatingPetals count={10} />

      {/* Distant temple & moon ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/2 h-96 w-full max-w-4xl -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(245,196,81,0.12)_0%,_rgba(14,124,107,0.09)_45%,_transparent_75%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center">
        {/* Eyebrow */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0.1}
          className="mb-4 text-center text-xs font-medium tracking-[0.28em] text-[#F5C451]/85 uppercase"
        >
          {birthdayConfig.divineWorld.eyebrow}
        </motion.p>

        {/* Sacred Vrindavan Framed Artwork */}
        <motion.div
          variants={divineRevealVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          custom={0.2}
          className="peacock-border-glow relative w-full overflow-hidden rounded-3xl border border-[#F5C451]/30 bg-[#070E24] p-2 sm:p-3"
        >
          {/* Ornate corner filigree accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 z-20 h-5 w-5 rounded-tl-lg border-t-2 border-l-2 border-[#F5C451]/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 z-20 h-5 w-5 rounded-tr-lg border-t-2 border-r-2 border-[#F5C451]/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 z-20 h-5 w-5 rounded-bl-lg border-b-2 border-l-2 border-[#F5C451]/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 z-20 h-5 w-5 rounded-br-lg border-r-2 border-b-2 border-[#F5C451]/70"
          />

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#060C20] sm:aspect-[16/9]">
            {!imgLoaded && (
              <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#0A1535] via-[#0E2448] to-[#060C20]" />
            )}

            <Image
              src={withBasePath(birthdayConfig.divineWorld.imageSrc)}
              alt={birthdayConfig.divineWorld.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 1024px"
              onLoad={() => setImgLoaded(true)}
              className={`object-cover object-center transition-all duration-1000 ${
                imgLoaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />

            {/* Soft edge vignette & flowing Yamuna shimmer overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_52%,_rgba(5,9,23,0.72)_100%)]"
            />
            <div
              aria-hidden="true"
              className="animate-river-shimmer pointer-events-none absolute right-0 bottom-0 left-0 h-[28%] bg-gradient-to-t from-[#09183B]/75 via-[#F5C451]/8 to-transparent"
            />
          </div>
        </motion.div>

        {/* Subtle Animated Bansuri Flute Motif + Drifting Notes */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE_DIVINE }}
          className="relative mt-8 flex flex-col items-center"
        >
          {/* Floating musical notes rising from the bansuri */}
          <div aria-hidden="true" className="pointer-events-none relative mb-1 h-8 w-44">
            {["♪", "♫", "♪"].map((note, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 12, x: (idx - 1) * 24 }}
                animate={{
                  opacity: [0, 0.9, 0],
                  y: [10, -18],
                  x: [(idx - 1) * 20, (idx - 1) * 28 + (idx % 2 === 0 ? 8 : -8)],
                }}
                transition={{
                  duration: 3.4,
                  delay: idx * 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-0 left-1/2 font-serif text-base text-[#F5C451]"
              >
                {note}
              </motion.span>
            ))}
          </div>

          {/* Golden Bansuri Flute SVG */}
          <svg
            viewBox="0 0 260 26"
            className="h-5 w-48 drop-shadow-[0_0_12px_rgba(245,196,81,0.45)] sm:w-56"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="bansuriGold" x1="0" y1="13" x2="260" y2="13" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A16207" />
                <stop offset="30%" stopColor="#F5C451" />
                <stop offset="65%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>
            <rect x="14" y="8.5" width="232" height="9" rx="4.5" fill="url(#bansuriGold)" />
            {/* Silk tassel thread bands */}
            <rect x="34" y="8" width="5" height="10" rx="1" fill="#0E7C6B" />
            <rect x="216" y="8" width="5" height="10" rx="1" fill="#E11D48" />
            {/* Flute finger holes */}
            {[95, 114, 133, 152, 171, 190].map((cx) => (
              <circle key={cx} cx={cx} cy="13" r="2.2" fill="#2A1605" />
            ))}
            {/* Blow hole */}
            <ellipse cx="56" cy="13" rx="3" ry="2.1" fill="#2A1605" />
          </svg>
        </motion.div>

        {/* Devotional Blessing Quote */}
        <motion.blockquote
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          custom={0.45}
          className="mt-6 max-w-3xl text-center font-serif text-2xl leading-relaxed font-medium text-[#FBF6EC] sm:text-3xl md:text-4xl"
        >
          <span className="text-glow-gold">&ldquo;{birthdayConfig.divineWorld.blessing}&rdquo;</span>
        </motion.blockquote>

        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          custom={0.6}
          className="mt-4 max-w-xl text-center text-sm font-light text-[#FBF6EC]/70 sm:text-base"
        >
          {birthdayConfig.divineWorld.caption}
        </motion.p>

        {/* Scroll down hint */}
        {onContinue && (
          <motion.button
            type="button"
            onClick={onContinue}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-10 flex flex-col items-center gap-1.5 text-xs tracking-[0.2em] text-[#F5C451]/75 uppercase transition-colors hover:text-[#F5C451]"
          >
            <span>Continue the surprise</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </motion.button>
        )}
      </div>
    </section>
  );
}
