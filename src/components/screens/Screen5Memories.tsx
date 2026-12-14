"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { birthdayConfig } from "@birthday-config";
import type { MemoryPhoto } from "@/types/birthday";
import { EASE_DIVINE, fadeUpVariant, galleryCardVariant } from "@/lib/animations";
import { withBasePath } from "@/lib/paths";

function MemoryCard({
  item,
  index,
  onSelect,
}: {
  item: MemoryPhoto;
  index: number;
  onSelect: () => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.button
      type="button"
      variants={galleryCardVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      custom={index}
      whileHover={{ y: -6 }}
      onClick={onSelect}
      className="group peacock-border-glow relative flex flex-col overflow-hidden rounded-2xl border border-[#F5C451]/25 bg-[#081028]/85 text-left transition-all duration-500 hover:border-[#F5C451]/65 hover:shadow-[0_18px_45px_rgba(245,196,81,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060C20]">
        {!loaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#0D1A3E] to-[#071028]" />
        )}

        <Image
          src={withBasePath(item.src)}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
          onLoad={() => setLoaded(true)}
          className={`object-cover transition-all duration-700 group-hover:scale-105 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Subtle gradient overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050917]/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60"
        />

        {/* Date pill & expand icon */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
          {item.dateLabel ? (
            <span className="rounded-full border border-[#F5C451]/30 bg-[#050917]/75 px-3 py-1 text-[11px] font-medium tracking-wider text-[#F5C451] backdrop-blur-md">
              {item.dateLabel}
            </span>
          ) : (
            <span />
          )}

          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#050917]/70 text-[#FBF6EC]/85 opacity-80 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#F5C451]/60 group-hover:text-[#F5C451] group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <h3 className="font-serif text-xl font-medium text-[#FBF6EC] transition-colors group-hover:text-[#FDE68A] sm:text-2xl">
          {item.caption}
        </h3>
        {item.note && (
          <p className="mt-2 line-clamp-2 text-sm font-light text-[#FBF6EC]/65">
            {item.note}
          </p>
        )}
      </div>
    </motion.button>
  );
}

export function Screen5Memories() {
  const items = birthdayConfig.memories.items;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeModal, showNext, showPrev]);

  const activePhoto = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="memories"
      aria-label="Our Memories"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center bg-gradient-to-b from-[#050917] via-[#0A132F] to-[#050917] px-5 py-24 sm:px-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            custom={0.1}
            className="text-xs font-medium tracking-[0.28em] text-[#F5C451]/90 uppercase"
          >
            {birthdayConfig.memories.eyebrow}
          </motion.p>

          <motion.h2
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            custom={0.2}
            className="text-glow-gold mt-3 font-serif text-3xl font-semibold text-[#FBF6EC] sm:text-5xl"
          >
            {birthdayConfig.memories.title}
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            custom={0.3}
            className="mx-auto mt-3 max-w-xl text-sm font-light text-[#FBF6EC]/70 sm:text-base"
          >
            {birthdayConfig.memories.subtitle}
          </motion.p>
        </div>

        {/* Interactive Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {items.map((item, idx) => (
            <MemoryCard
              key={item.id}
              item={item}
              index={idx}
              onSelect={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030612]/90 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.35, ease: EASE_DIVINE }}
              onClick={(e) => e.stopPropagation()}
              className="peacock-border-glow relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#F5C451]/35 bg-[#081028]"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close photo"
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#050917]/80 text-[#FBF6EC] backdrop-blur-md transition-colors hover:border-[#F5C451] hover:text-[#F5C451]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Image frame */}
              <div className="relative aspect-[4/3] max-h-[68dvh] w-full bg-[#040714]">
                <Image
                  src={withBasePath(activePhoto.src)}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous memory"
                      className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#050917]/75 text-[#FBF6EC] backdrop-blur-md transition-all hover:border-[#F5C451] hover:text-[#F5C451]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next memory"
                      className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#050917]/75 text-[#FBF6EC] backdrop-blur-md transition-all hover:border-[#F5C451] hover:text-[#F5C451]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption footer */}
              <div className="border-t border-[#F5C451]/15 bg-[#070E24] px-6 py-5 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-[#FDE68A]">
                    {activePhoto.caption}
                  </h3>
                  {activePhoto.dateLabel && (
                    <span className="rounded-full border border-[#F5C451]/25 px-3 py-0.5 text-xs text-[#F5C451]/85">
                      {activePhoto.dateLabel}
                    </span>
                  )}
                </div>
                {activePhoto.note && (
                  <p className="mt-2 text-sm font-light text-[#FBF6EC]/80 sm:text-base">
                    {activePhoto.note}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
