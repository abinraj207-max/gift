"use client";

export interface JourneyChapter {
  id: string;
  label: string;
}

interface JourneyProgressProps {
  chapters: JourneyChapter[];
  activeIndex: number;
  onSelect: (id: string) => void;
}

export function JourneyProgress({
  chapters,
  activeIndex,
  onSelect,
}: JourneyProgressProps) {
  const progressPct =
    chapters.length > 1 ? (activeIndex / (chapters.length - 1)) * 100 : 0;

  return (
    <>
      {/* Mobile subtle top golden thread */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-40 h-[2px] bg-white/5 md:hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#14B8A6] via-[#F5C451] to-[#F4A8B8] transition-all duration-500"
          style={{ width: `${Math.max(8, progressPct)}%` }}
        />
      </div>

      {/* Desktop right-side lotus-bead chapter rail */}
      <nav
        aria-label="Birthday journey chapters"
        className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 md:flex"
      >
        {chapters.map((chapter, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onSelect(chapter.id)}
              className="group flex items-center gap-3 focus:outline-none"
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? "step" : undefined}
            >
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? "bg-[#0A132C]/85 text-[#F5C451] opacity-100 backdrop-blur-sm"
                    : "text-[#FBF6EC]/70 opacity-0 group-hover:opacity-100"
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "h-3 w-3 bg-[#F5C451] shadow-[0_0_12px_rgba(245,196,81,0.9)]"
                    : "h-2 w-2 bg-[#FBF6EC]/30 group-hover:scale-125 group-hover:bg-[#14B8A6]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
