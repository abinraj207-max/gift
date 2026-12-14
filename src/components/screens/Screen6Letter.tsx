"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailOpen, Sparkles } from "lucide-react";
import { birthdayConfig } from "@birthday-config";
import { EASE_DIVINE, fadeUpVariant } from "@/lib/animations";

export function Screen6Letter() {
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  const fullText = birthdayConfig.letter.body;
  const isTypingDone = typedCount >= fullText.length;

  useEffect(() => {
    if (!isOpen || isTypingDone) return;

    const currentChar = fullText[typedCount];
    const delay = currentChar === "\n" ? 110 : currentChar === "." ? 55 : 22;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(fullText.length, prev + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isOpen, isTypingDone, typedCount, fullText]);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);
  };

  const handleRevealAll = () => {
    setTypedCount(fullText.length);
  };

  return (
    <section
      id="letter"
      aria-label="A Letter From Me"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#050917] via-[#0B1739] to-[#050917] px-5 py-24 sm:px-8"
    >
      {/* Warm golden candlelight glow behind envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(245,196,81,0.16)_0%,_rgba(14,124,107,0.1)_48%,_transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          custom={0.1}
          className="text-center text-xs font-medium tracking-[0.28em] text-[#F5C451]/90 uppercase"
        >
          {birthdayConfig.letter.eyebrow}
        </motion.p>

        <motion.h2
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          custom={0.2}
          className="text-glow-gold mt-3 text-center font-serif text-3xl font-semibold text-[#FBF6EC] sm:text-5xl"
        >
          {birthdayConfig.letter.title}
        </motion.h2>

        {/* Interactive Envelope + Sliding Letter Container */}
        <div className="mt-12 w-full max-w-xl">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="closed-envelope"
                type="button"
                onClick={handleOpenEnvelope}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04, y: -12 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.55, ease: EASE_DIVINE }}
                aria-label="Open birthday letter envelope"
                className="group peacock-border-glow relative mx-auto flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#F5C451]/45 bg-gradient-to-br from-[#0F1F4B] via-[#0B1738] to-[#081028] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
              >
                {/* Envelope triangular flap lines */}
                <svg
                  viewBox="0 0 400 250"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0 L200 135 L400 0"
                    fill="rgba(245, 196, 81, 0.06)"
                    stroke="rgba(245, 196, 81, 0.35)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M0 250 L155 110 M400 250 L245 110"
                    stroke="rgba(245, 196, 81, 0.18)"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Wax Seal */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F5C451]/80 bg-gradient-to-br from-[#B91C1C] via-[#991B1B] to-[#7F1D1D] shadow-[0_0_26px_rgba(245,196,81,0.45)] transition-transform duration-500 group-hover:scale-110 sm:h-20 sm:w-20">
                    <MailOpen className="h-7 w-7 text-[#FDE68A] sm:h-8 sm:w-8" />
                  </div>

                  <p className="mt-5 font-script text-2xl text-[#FDE68A] sm:text-3xl">
                    For {birthdayConfig.recipientName}
                  </p>

                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#F5C451]/30 bg-[#050917]/65 px-4 py-1 text-xs tracking-wider text-[#FBF6EC]/90">
                    <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" />
                    <span>{birthdayConfig.letter.envelopeHint}</span>
                  </span>
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, ease: EASE_DIVINE }}
                className="relative"
              >
                {/* Opened envelope pocket silhouette at top */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-[-18px] flex h-12 w-[92%] items-center justify-center rounded-t-2xl border-t border-r border-l border-[#F5C451]/35 bg-gradient-to-b from-[#14275E] to-[#0B1538]"
                >
                  <span className="text-[11px] tracking-[0.22em] text-[#F5C451]/85 uppercase">
                    Opened with Love
                  </span>
                </div>

                {/* Krishna-Themed Royal Indigo & Gold Sacred Scroll */}
                <motion.div
                  initial={{ y: 48, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.12, ease: EASE_DIVINE }}
                  className="peacock-border-glow relative rounded-3xl border border-[#F5C451]/50 bg-gradient-to-b from-[#0E1C46] via-[#091333] to-[#060D24] p-7 text-[#FFFDF7] shadow-[0_28px_80px_rgba(0,0,0,0.75)] selection:bg-[#14B8A6]/35 selection:text-[#FFFDF7] sm:p-11"
                >
                  {/* Subtle inner peacock-gold border */}
                  <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#F5C451]/25" />

                  <div className="relative z-10">
                    <div className="mb-6 flex items-center justify-between border-b border-[#F5C451]/25 pb-3.5 text-xs font-medium tracking-[0.22em] text-[#F5C451] uppercase">
                      <span>{birthdayConfig.birthdayDate}</span>
                      <span className="flex items-center gap-1.5 text-[#5EEAD4]">
                        <span>Vrindavan Blessings</span>
                        <span aria-hidden="true">🦚</span>
                      </span>
                    </div>

                    <div
                      style={{ color: "#FFF9EB" }}
                      className="min-h-[280px] whitespace-pre-wrap font-serif text-lg leading-[1.85] tracking-wide text-[#FFF9EB] sm:text-xl"
                    >
                      {fullText.slice(0, typedCount)}
                      {!isTypingDone && (
                        <span
                          aria-hidden="true"
                          className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-[#F5C451] align-middle"
                        />
                      )}
                    </div>

                    {!isTypingDone && (
                      <div className="mt-6 flex justify-end">
                        <button
                          type="button"
                          onClick={handleRevealAll}
                          className="rounded-full border border-[#F5C451]/35 bg-[#0D1B44]/80 px-4 py-1.5 text-xs font-medium tracking-wider text-[#F5C451] transition-colors hover:border-[#F5C451] hover:text-[#FEF08A]"
                        >
                          Read full letter immediately
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
