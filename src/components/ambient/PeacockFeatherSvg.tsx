"use client";

import { useId } from "react";

interface PeacockFeatherSvgProps {
  className?: string;
  withAura?: boolean;
}

export function PeacockFeatherSvg({
  className = "w-36 h-56",
  withAura = true,
}: PeacockFeatherSvgProps) {
  const uid = useId().replace(/:/g, "");
  const shaftId = `shaft-${uid}`;
  const emeraldId = `emerald-${uid}`;
  const sapphireId = `sapphire-${uid}`;
  const bronzeId = `bronze-${uid}`;
  const auraId = `aura-${uid}`;

  // Precompute symmetric feather barb paths along the central quill
  const leftBarbs = Array.from({ length: 22 }, (_, i) => {
    const t = i / 21;
    const y = 260 - t * 185;
    const spread = Math.sin(Math.pow(t, 0.78) * Math.PI) * 58 + 14;
    const curveY = y - 16 - t * 14;
    return `M 100 ${y.toFixed(1)} Q ${(100 - spread * 0.55).toFixed(1)} ${(y - 6).toFixed(1)} ${(100 - spread).toFixed(1)} ${curveY.toFixed(1)}`;
  });

  const rightBarbs = Array.from({ length: 22 }, (_, i) => {
    const t = i / 21;
    const y = 260 - t * 185;
    const spread = Math.sin(Math.pow(t, 0.78) * Math.PI) * 58 + 14;
    const curveY = y - 16 - t * 14;
    return `M 100 ${y.toFixed(1)} Q ${(100 + spread * 0.55).toFixed(1)} ${(y - 6).toFixed(1)} ${(100 + spread).toFixed(1)} ${curveY.toFixed(1)}`;
  });

  return (
    <svg
      viewBox="0 0 200 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={auraId} cx="50%" cy="32%" r="48%">
          <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.42" />
          <stop offset="52%" stopColor="#F5C451" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#050917" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={shaftId} x1="100" y1="305" x2="100" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A67C2E" />
          <stop offset="50%" stopColor="#F5C451" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>

        <linearGradient id={emeraldId} x1="40" y1="240" x2="160" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B5E54" />
          <stop offset="50%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#5EEAD4" />
        </linearGradient>

        <radialGradient id={bronzeId} cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="48%" stopColor="#D49B27" />
          <stop offset="82%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#064E3B" />
        </radialGradient>

        <radialGradient id={sapphireId} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#0B1340" />
          <stop offset="60%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#38BDF8" />
        </radialGradient>
      </defs>

      {/* Soft divine aura behind the eye */}
      {withAura && <circle cx="100" cy="96" r="88" fill={`url(#${auraId})`} />}

      {/* Lower fine emerald barbs */}
      <g stroke={`url(#${emeraldId})`} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.72">
        {leftBarbs.map((d, idx) => (
          <path key={`lb-${idx}`} d={d} />
        ))}
        {rightBarbs.map((d, idx) => (
          <path key={`rb-${idx}`} d={d} />
        ))}
      </g>

      {/* Crown fringe barbs radiating around the eye */}
      <g stroke="#2DD4BF" strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.65">
        {Array.from({ length: 18 }, (_, i) => {
          const angle = (-155 + (i * 130) / 17) * (Math.PI / 180);
          const x1 = 100 + Math.cos(angle) * 34;
          const y1 = 92 + Math.sin(angle) * 44;
          const x2 = 100 + Math.cos(angle) * 60;
          const y2 = 90 + Math.sin(angle) * 70;
          return (
            <line
              key={`fringe-${i}`}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
            />
          );
        })}
      </g>

      {/* Outer emerald-bronze feather eye (Chandrika) */}
      <ellipse
        cx="100"
        cy="92"
        rx="38"
        ry="48"
        fill={`url(#${bronzeId})`}
        stroke="#F5C451"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Luminous turquoise halo ring */}
      <ellipse cx="100" cy="94" rx="26" ry="34" fill="#2DD4BF" fillOpacity="0.82" />

      {/* Warm golden inner ring */}
      <ellipse cx="100" cy="96" rx="20" ry="26" fill="#F5C451" fillOpacity="0.88" />

      {/* Deep royal sapphire heart */}
      <path
        d="M100 76C110 76 116 86 116 97C116 109 108 117 100 117C92 117 84 109 84 97C84 86 90 76 100 76Z"
        fill={`url(#${sapphireId})`}
      />

      {/* Subtle notch & starlight catchlight inside sapphire eye */}
      <path
        d="M95 113C98 107 102 107 105 113"
        stroke="#38BDF8"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="94" cy="88" r="2.6" fill="#FBF6EC" fillOpacity="0.85" />
      <circle cx="106" cy="93" r="1.3" fill="#F5C451" fillOpacity="0.75" />

      {/* Central golden quill / shaft */}
      <path
        d="M100 306C99.5 235 100 160 100 96"
        stroke={`url(#${shaftId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M100 96C100 76 100 60 100 48"
        stroke="#FDE68A"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
