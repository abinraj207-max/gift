"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "@birthday-config";
import { EASE_DIVINE } from "@/lib/animations";
import { PeacockFeatherSvg } from "@/components/ambient/PeacockFeatherSvg";
import { StarfieldCanvas } from "@/components/ambient/StarfieldCanvas";
import { FloatingPetals } from "@/components/ambient/FloatingPetals";

interface Screen1MagicalEntryProps {
  onOpenSurprise: () => void;
}

export function Screen1MagicalEntry({
  onOpenSurprise,
}: Screen1MagicalEntryProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpenSurprise();
    }, 650);
  };

  return (
    <motion.section
      aria-label="Magical Entry"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
      transition={{ duration: 0.9, ease: EASE_DIVINE }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_#122354_0%,_#070D24_48%,_#040714_100%)] px-6 py-16 text-center"
    >
      <StarfieldCanvas density="dense" />
      <FloatingPetals count={8} />

      {/* Subtle golden moonlight wash at top center */}
      <div
        aria-hidden="true"
        className="animate-divine-halo pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(245,196,81,0.22)_0%,_rgba(20,184,166,0.08)_48%,_transparent_75%)] blur-2xl sm:h-[420px] sm:w-[420px]"
      />

      {/* Slowly swaying peacock feathers flanking the sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 -left-10 opacity-45 sm:bottom-12 sm:left-6 md:left-16 md:opacity-65"
      >
        <div className="animate-feather-sway">
          <PeacockFeatherSvg className="h-44 w-28 sm:h-60 sm:w-40 md:h-72 md:w-48" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 -right-10 opacity-40 sm:top-20 sm:right-6 md:right-16 md:opacity-60"
      >
        <div className="animate-feather-sway-reverse">
          <PeacockFeatherSvg className="h-40 w-24 rotate-[-14deg] sm:h-56 sm:w-36 md:h-68 md:w-44" />
        </div>
      </div>

      {/* Main focal typography */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE_DIVINE }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5C451]/25 bg-[#0C1738]/60 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#F5C451]/90 uppercase backdrop-blur-sm"
        >
          <span>{birthdayConfig.birthdayDate}</span>
          <span aria-hidden="true">·</span>
          <span>A Sacred Celebration</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.45, ease: EASE_DIVINE }}
          className="font-serif text-4xl leading-[1.2] font-medium tracking-wide text-[#FBF6EC] sm:text-5xl md:text-6xl"
        >
          <span className="block text-[#FBF6EC]/90">{birthdayConfig.entry.lineOne}</span>
          <span className="text-glow-gold mt-2 block bg-gradient-to-r from-[#FDE68A] via-[#F5C451] to-[#5EEAD4] bg-clip-text font-semibold italic text-transparent">
            {birthdayConfig.entry.lineTwo}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease: EASE_DIVINE }}
          className="mt-7 max-w-md text-base font-light tracking-wide text-[#FBF6EC]/80 sm:text-lg"
        >
          {birthdayConfig.entry.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 1.35, ease: EASE_DIVINE }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            className="glow-gold-soft group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#F5C451]/55 bg-gradient-to-r from-[#112352] via-[#0F4D4A] to-[#112352] px-8 py-4 text-base font-medium tracking-wide text-[#FBF6EC] transition-all duration-500 hover:scale-[1.03] hover:border-[#F5C451] hover:shadow-[0_0_40px_rgba(245,196,81,0.38)] active:scale-95 disabled:opacity-80 sm:px-10 sm:py-4 sm:text-lg"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F5C451]/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
            />
            <Sparkles className="h-5 w-5 text-[#F5C451] transition-transform duration-500 group-hover:rotate-12" />
            <span className="relative">{birthdayConfig.entry.ctaLabel}</span>
          </button>
        </motion.div>
      </div>

      {/* Golden veil transition burst when button is clicked */}
      {isOpening && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 2.2 }}
          transition={{ duration: 0.65, ease: EASE_DIVINE }}
          className="pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(circle,_rgba(245,196,81,0.55)_0%,_rgba(14,124,107,0.35)_45%,_#050917_85%)]"
        />
      )}
    </motion.section>
  );
}
