"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { EASE_DIVINE } from "@/lib/animations";
import {
  JourneyProgress,
  type JourneyChapter,
} from "@/components/ambient/JourneyProgress";
import { Screen1MagicalEntry } from "@/components/screens/Screen1MagicalEntry";
import { Screen2KrishnaWorld } from "@/components/screens/Screen2KrishnaWorld";
import { Screen3BirthdayReveal } from "@/components/screens/Screen3BirthdayReveal";
import { Screen4SpecialBlessing } from "@/components/screens/Screen4SpecialBlessing";
import { Screen5Memories } from "@/components/screens/Screen5Memories";
import { Screen6Letter } from "@/components/screens/Screen6Letter";
import { Screen7FinalSurprise } from "@/components/screens/Screen7FinalSurprise";

const JOURNEY_CHAPTERS: JourneyChapter[] = [
  { id: "vrindavan", label: "Vrindavan" },
  { id: "birthday-reveal", label: "Celebration" },
  { id: "blessing", label: "Blessing" },
  { id: "memories", label: "Memories" },
  { id: "letter", label: "Letter" },
  { id: "finale", label: "Finale" },
];

export function BirthdayExperience() {
  const [hasEntered, setHasEntered] = useState(false);
  const [journeyKey, setJourneyKey] = useState(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  const handleOpenSurprise = useCallback(() => {
    setHasEntered(true);
    setActiveChapterIndex(0);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleReplay = useCallback(() => {
    setHasEntered(false);
    setActiveChapterIndex(0);
    setJourneyKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Track which chapter is currently centered in the viewport
  useEffect(() => {
    if (!hasEntered) return;

    const elements = JOURNEY_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = JOURNEY_CHAPTERS.findIndex((c) => c.id === entry.target.id);
            if (idx !== -1) {
              setActiveChapterIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [hasEntered, journeyKey]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full bg-[#050917] text-[#FBF6EC]">
        <AnimatePresence mode="wait">
          {!hasEntered ? (
            <Screen1MagicalEntry
              key={`entry-${journeyKey}`}
              onOpenSurprise={handleOpenSurprise}
            />
          ) : (
            <motion.main
              key={`journey-${journeyKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE_DIVINE }}
              className="relative w-full"
            >
              <JourneyProgress
                chapters={JOURNEY_CHAPTERS}
                activeIndex={activeChapterIndex}
                onSelect={scrollToSection}
              />

              <Screen2KrishnaWorld
                onContinue={() => scrollToSection("birthday-reveal")}
              />
              <Screen3BirthdayReveal />
              <Screen4SpecialBlessing />
              <Screen5Memories />
              <Screen6Letter />
              <Screen7FinalSurprise onReplay={handleReplay} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
