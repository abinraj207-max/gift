"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import { birthdayConfig } from "@birthday-config";
import { createSeededRandom, EASE_DIVINE } from "@/lib/animations";

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  size: number;
  isPetal: boolean;
}

function generateBurst(count: number, seed: number): ConfettiPiece[] {
  const rand = createSeededRandom(seed);
  const colors = ["#F5C451", "#14B8A6", "#F4A8B8", "#FDE68A", "#38BDF8", "#FB7185"];
  return Array.from({ length: count }, (_, i) => {
    const angle = rand() * Math.PI * 2;
    const distance = 90 + rand() * 240;
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - 40,
      rotate: Math.round((rand() - 0.5) * 520),
      color: colors[i % colors.length],
      size: 6 + Math.round(rand() * 7),
      isPetal: i % 3 === 0,
    };
  });
}

const BURST_PIECES = generateBurst(44, 991199);

const CONVERGE_NODES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  return {
    id: i,
    startX: Math.round(Math.cos(angle) * 210),
    startY: Math.round(Math.sin(angle) * 160),
    delay: (i % 6) * 0.06,
  };
});

export function Screen3BirthdayReveal() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.35 });

  // Sequence stages: 0=idle, 1=darkness, 2=particles gather, 3=cake appears, 4=candles lighting, 5=confetti burst, 6=text reveal
  const [stage, setStage] = useState(0);
  const [litCandles, setLitCandles] = useState(0);
  const [cycle, setCycle] = useState(0);

  const candleCount = Math.max(3, Math.min(7, birthdayConfig.birthdayReveal.candleCount));
  const mainHeading = birthdayConfig.birthdayReveal.headingTemplate.replace(
    "{name}",
    birthdayConfig.recipientName
  );

  useEffect(() => {
    if (!inView) return;

    const timers: number[] = [];
    timers.push(window.setTimeout(() => setStage(1), 60));
    timers.push(window.setTimeout(() => setStage(2), 350));
    timers.push(window.setTimeout(() => setStage(3), 1200));
    timers.push(window.setTimeout(() => setStage(4), 1750));

    for (let c = 1; c <= candleCount; c++) {
      timers.push(window.setTimeout(() => setLitCandles(c), 1750 + c * 280));
    }

    const burstAt = 1750 + candleCount * 280 + 350;
    timers.push(window.setTimeout(() => setStage(5), burstAt));
    timers.push(window.setTimeout(() => setStage(6), burstAt + 420));

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [inView, candleCount, cycle]);

  const handleReplayReveal = () => {
    setStage(0);
    setLitCandles(0);
    setCycle((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="birthday-reveal"
      aria-label="Birthday Reveal"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#03050F] px-6 py-24 text-center"
    >
      {/* Stage 1: Sacred darkness backdrop that softly warms after candles light */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: stage >= 4 ? 1 : 0.25,
        }}
        transition={{ duration: 1.4 }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(245,196,81,0.16)_0%,_rgba(12,23,56,0.45)_45%,_#03050F_85%)]"
      />

      {/* Festive decorative bunting & glowing lights once stage >= 5 */}
      {stage >= 5 && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_DIVINE }}
          className="pointer-events-none absolute top-4 right-0 left-0 flex justify-center overflow-hidden opacity-75"
        >
          <svg viewBox="0 0 800 70" className="h-14 w-full max-w-4xl" fill="none">
            <path
              d="M0 10 Q200 45 400 12 T800 10"
              stroke="#F5C451"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            {[80, 160, 240, 320, 400, 480, 560, 640, 720].map((cx, idx) => (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy={idx % 2 === 0 ? 27 : 22}
                  r="4.5"
                  fill={idx % 3 === 0 ? "#F5C451" : idx % 3 === 1 ? "#14B8A6" : "#F4A8B8"}
                />
                <circle
                  cx={cx}
                  cy={idx % 2 === 0 ? 27 : 22}
                  r="11"
                  fill={idx % 3 === 0 ? "#F5C451" : idx % 3 === 1 ? "#14B8A6" : "#F4A8B8"}
                  fillOpacity="0.18"
                />
              </g>
            ))}
          </svg>
        </motion.div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: stage >= 1 ? 0.85 : 0, y: stage >= 1 ? 0 : 10 }}
          transition={{ duration: 0.7 }}
          className="mb-6 text-xs font-medium tracking-[0.28em] text-[#F5C451] uppercase"
        >
          {birthdayConfig.birthdayReveal.eyebrow}
        </motion.p>

        {/* Central Stage: Converging Particles -> Birthday Cake -> Candles -> Confetti */}
        <div className="relative flex h-64 w-full max-w-sm items-center justify-center sm:h-72">
          {/* Stage 2: Particles gathering toward center */}
          {stage >= 2 && stage < 4 && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {CONVERGE_NODES.map((node) => (
                <motion.span
                  key={`${cycle}-conv-${node.id}`}
                  initial={{ x: node.startX, y: node.startY, opacity: 0, scale: 0.5 }}
                  animate={{ x: 0, y: 12, opacity: [0, 1, 0.9, 0], scale: [0.6, 1.3, 0.4] }}
                  transition={{ duration: 0.95, delay: node.delay, ease: "easeInOut" }}
                  className="absolute h-2.5 w-2.5 rounded-full bg-[#F5C451] shadow-[0_0_14px_#F5C451]"
                />
              ))}
            </div>
          )}

          {/* Stage 5: Confetti & flower petals explosion */}
          {stage >= 5 && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {BURST_PIECES.map((piece) => (
                <motion.span
                  key={`${cycle}-burst-${piece.id}`}
                  initial={{ x: 0, y: 10, scale: 0, rotate: 0, opacity: 1 }}
                  animate={{
                    x: piece.x,
                    y: piece.y + 40,
                    scale: [0, 1.15, 0.9],
                    rotate: piece.rotate,
                    opacity: [1, 1, 0],
                  }}
                  transition={{ duration: 2.4, ease: EASE_DIVINE }}
                  style={{
                    width: piece.size,
                    height: piece.isPetal ? piece.size * 1.4 : piece.size * 0.65,
                    backgroundColor: piece.color,
                    borderRadius: piece.isPetal ? "60% 60% 60% 10%" : "2px",
                  }}
                  className="absolute shadow-[0_0_8px_rgba(245,196,81,0.35)]"
                />
              ))}
            </div>
          )}

          {/* Stage 3 & 4: Ornate Birthday Cake with Candles Lighting One by One */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72, y: 26 }}
            animate={{
              opacity: stage >= 3 ? 1 : 0,
              scale: stage >= 3 ? 1 : 0.72,
              y: stage >= 3 ? 0 : 26,
            }}
            transition={{ duration: 0.9, ease: EASE_DIVINE }}
            className="relative flex flex-col items-center"
          >
            {/* Warm candlelight aura */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,_rgba(245,196,81,0.35)_0%,_transparent_70%)] blur-xl transition-opacity duration-700 ${
                litCandles > 0 ? "opacity-100" : "opacity-0"
              }`}
            />

            <svg
              viewBox="0 0 260 220"
              className="h-56 w-64 drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)] sm:h-64 sm:w-72"
              fill="none"
              aria-label="Birthday cake with lit candles"
            >
              <defs>
                <linearGradient id="cakeTier1" x1="50" y1="130" x2="210" y2="180" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1B2A5E" />
                  <stop offset="50%" stopColor="#263B7A" />
                  <stop offset="100%" stopColor="#132049" />
                </linearGradient>
                <linearGradient id="cakeTier2" x1="75" y1="88" x2="185" y2="132" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0E7C6B" />
                  <stop offset="50%" stopColor="#14B8A6" />
                  <stop offset="100%" stopColor="#0B5E54" />
                </linearGradient>
                <linearGradient id="goldStand" x1="35" y1="184" x2="225" y2="200" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#926115" />
                  <stop offset="50%" stopColor="#F5C451" />
                  <stop offset="100%" stopColor="#926115" />
                </linearGradient>
              </defs>

              {/* Golden Cake Stand */}
              <ellipse cx="130" cy="186" rx="92" ry="12" fill="url(#goldStand)" />
              <path d="M112 196 L148 196 L156 212 L104 212 Z" fill="url(#goldStand)" />
              <ellipse cx="130" cy="212" rx="34" ry="5" fill="#D49B27" />

              {/* Bottom Cake Tier */}
              <rect x="52" y="132" width="156" height="52" rx="10" fill="url(#cakeTier1)" stroke="#F5C451" strokeOpacity="0.55" strokeWidth="1.5" />
              {/* Cream frosting drips on bottom tier */}
              <path
                d="M52 138 Q65 152 78 139 Q91 155 104 140 Q117 154 130 139 Q143 155 156 140 Q169 154 182 139 Q195 150 208 138 L208 132 L52 132 Z"
                fill="#FBF6EC"
                fillOpacity="0.92"
              />
              {/* Golden pearls along bottom base */}
              {[66, 82, 98, 114, 130, 146, 162, 178, 194].map((cx) => (
                <circle key={cx} cx={cx} cy="179" r="3" fill="#F5C451" />
              ))}

              {/* Top Cake Tier */}
              <rect x="76" y="88" width="108" height="44" rx="9" fill="url(#cakeTier2)" stroke="#F5C451" strokeOpacity="0.6" strokeWidth="1.5" />
              {/* Cream icing crown */}
              <path
                d="M76 94 Q88 106 100 94 Q112 108 124 94 Q136 108 148 94 Q160 106 172 94 Q178 100 184 94 L184 88 L76 88 Z"
                fill="#FBF6EC"
                fillOpacity="0.94"
              />
              {/* Lotus decorative dot motif */}
              {[94, 112, 130, 148, 166].map((cx) => (
                <circle key={cx} cx={cx} cy="116" r="2.6" fill="#FDE68A" />
              ))}

              {/* Candles lighting up one by one */}
              {Array.from({ length: candleCount }, (_, idx) => {
                const spread = 72;
                const x =
                  candleCount === 1
                    ? 130
                    : 130 - spread / 2 + (idx * spread) / (candleCount - 1);
                const isLit = idx < litCandles;
                return (
                  <g key={idx}>
                    {/* Candle body */}
                    <rect
                      x={x - 3.5}
                      y="54"
                      width="7"
                      height="34"
                      rx="2"
                      fill={idx % 2 === 0 ? "#FDE68A" : "#F4A8B8"}
                      stroke="#F5C451"
                      strokeWidth="0.8"
                    />
                    {/* Wick */}
                    <line x1={x} y1="49" x2={x} y2="54" stroke="#3F2E18" strokeWidth="1.4" />
                    {/* Flame */}
                    {isLit && (
                      <g>
                        <circle cx={x} cy="42" r="11" fill="#F5C451" fillOpacity="0.28" />
                        <path
                          className="animate-flame-flicker"
                          d={`M${x} 31 C${x + 4.5} 37 ${x + 4.5} 45 ${x} 48 C${x - 4.5} 45 ${x - 4.5} 37 ${x} 31 Z`}
                          fill="#F59E0B"
                        />
                        <path
                          className="animate-flame-flicker"
                          d={`M${x} 35 C${x + 2.2} 39 ${x + 2.2} 44 ${x} 46.5 C${x - 2.2} 44 ${x - 2.2} 39 ${x} 35 Z`}
                          fill="#FEF9C3"
                        />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </motion.div>
        </div>

        {/* Stage 6: Elegant Birthday Heading & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: stage >= 6 ? 1 : 0, y: stage >= 6 ? 0 : 24 }}
          transition={{ duration: 1, ease: EASE_DIVINE }}
          className="mt-4 flex flex-col items-center"
        >
          <h2 className="text-glow-gold font-serif text-4xl leading-tight font-semibold tracking-wide text-[#FBF6EC] sm:text-5xl md:text-6xl">
            <span className="bg-gradient-to-r from-[#FEF08A] via-[#F5C451] to-[#F4A8B8] bg-clip-text text-transparent">
              {mainHeading}
            </span>
          </h2>

          <p className="mt-4 max-w-lg text-base font-light tracking-wide text-[#FBF6EC]/85 sm:text-xl">
            {birthdayConfig.birthdayReveal.subtitle}
          </p>

          <div className="mt-8 flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C451]/30 bg-[#0D1736]/75 px-4 py-1.5 text-xs text-[#F5C451]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Make a wish under the stars</span>
            </span>

            <button
              type="button"
              onClick={handleReplayReveal}
              aria-label="Replay birthday cake reveal"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-[#FBF6EC]/75 transition-colors hover:border-[#F5C451]/40 hover:text-[#FBF6EC]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay Reveal</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
