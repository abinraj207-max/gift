"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { birthdayConfig } from "@birthday-config";
import { EASE_DIVINE, fadeUpVariant } from "@/lib/animations";
import { FloatingPetals } from "@/components/ambient/FloatingPetals";
import { PeacockFeatherSvg } from "@/components/ambient/PeacockFeatherSvg";
import { StarfieldCanvas } from "@/components/ambient/StarfieldCanvas";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

function FireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];
    const palette = ["#F5C451", "#14B8A6", "#F4A8B8", "#FDE68A", "#7DD3FC"];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const launchBurst = () => {
      if (width === 0 || height === 0) return;
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.14 + Math.random() * 0.36);
      const color = palette[Math.floor(Math.random() * palette.length)];
      const count = width < 640 ? 26 : 38;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
        const speed = 1.1 + Math.random() * 2.6;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.008,
          color,
          size: 1.6 + Math.random() * 1.8,
        });
      }
    };

    launchBurst();
    const burstInterval = window.setInterval(launchBurst, 1500);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.028; // gentle gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.clearInterval(burstInterval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

interface Screen7FinalSurpriseProps {
  onReplay: () => void;
}

export function Screen7FinalSurprise({ onReplay }: Screen7FinalSurpriseProps) {
  return (
    <section
      id="finale"
      aria-label="Final Surprise"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_bottom,_#112352_0%,_#070D24_55%,_#040714_100%)] px-6 py-24 text-center"
    >
      <StarfieldCanvas density="dense" />
      <FloatingPetals count={12} />
      <FireworksCanvas />

      {/* Decorative flanking peacock feathers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 -left-10 opacity-40 sm:left-8 md:left-16 md:opacity-55"
      >
        <div className="animate-feather-sway">
          <PeacockFeatherSvg className="h-44 w-28 sm:h-60 sm:w-40" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 -right-10 opacity-40 sm:right-8 md:right-16 md:opacity-55"
      >
        <div className="animate-feather-sway-reverse">
          <PeacockFeatherSvg className="h-44 w-28 sm:h-60 sm:w-40" />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        {/* Miniature Animated Celebration Cake Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE_DIVINE }}
          className="mb-8"
        >
          <svg
            viewBox="0 0 120 110"
            className="h-24 w-24 drop-shadow-[0_0_24px_rgba(245,196,81,0.42)] sm:h-28 sm:w-28"
            fill="none"
            aria-hidden="true"
          >
            {/* Cake base */}
            <ellipse cx="60" cy="96" rx="44" ry="6" fill="#D49B27" />
            <rect x="26" y="62" width="68" height="30" rx="6" fill="#1B2A5E" stroke="#F5C451" strokeWidth="1.2" />
            <path d="M26 67 Q36 76 46 67 Q56 76 66 67 Q76 76 86 67 Q90 71 94 67 L94 62 L26 62 Z" fill="#FBF6EC" />
            <rect x="38" y="42" width="44" height="20" rx="5" fill="#0E7C6B" stroke="#F5C451" strokeWidth="1.2" />
            <path d="M38 46 Q46 53 54 46 Q62 53 70 46 Q76 52 82 46 L82 42 L38 42 Z" fill="#FBF6EC" />
            {/* Three glowing candles */}
            {[48, 60, 72].map((cx) => (
              <g key={cx}>
                <rect x={cx - 2} y="25" width="4" height="17" rx="1.5" fill="#FDE68A" />
                <circle cx={cx} cy="19" r="6" fill="#F5C451" fillOpacity="0.3" />
                <path
                  className="animate-flame-flicker"
                  d={`M${cx} 13 C${cx + 2.8} 16.5 ${cx + 2.8} 21 ${cx} 23 C${cx - 2.8} 21 ${cx - 2.8} 16.5 ${cx} 13 Z`}
                  fill="#F59E0B"
                />
              </g>
            ))}
          </svg>
        </motion.div>

        {/* Heartfelt Closing Lines */}
        <div className="space-y-3 font-serif text-2xl leading-relaxed font-medium text-[#FBF6EC] sm:text-4xl">
          {birthdayConfig.finalSurprise.lines.map((line, idx) => (
            <motion.p
              key={idx}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              custom={0.15 + idx * 0.2}
              className={
                idx === birthdayConfig.finalSurprise.lines.length - 1
                  ? "text-glow-gold pt-2 text-[#FDE68A]"
                  : "text-[#FBF6EC]/90"
              }
            >
              {line}
            </motion.p>
          ))}
        </div>

        {/* Script Signature */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          custom={0.8}
          className="mt-8 font-script text-3xl text-[#F5C451] sm:text-4xl"
        >
          {birthdayConfig.finalSurprise.signature}
        </motion.p>

        {/* Replay Button */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          custom={1.0}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onReplay}
            className="glow-gold-soft inline-flex items-center gap-2.5 rounded-full border border-[#F5C451]/50 bg-[#0D1A3D]/80 px-7 py-3.5 text-sm font-medium tracking-wider text-[#FBF6EC] transition-all duration-300 hover:scale-[1.03] hover:border-[#F5C451] hover:bg-[#132659] active:scale-95 sm:text-base"
          >
            <RotateCcw className="h-4 w-4 text-[#F5C451]" />
            <span>{birthdayConfig.finalSurprise.replayLabel}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
