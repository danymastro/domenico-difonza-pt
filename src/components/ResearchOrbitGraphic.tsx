"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const ORBIT_LOGOS = [
  { id: "unimol", src: "/logos/unimol.svg", alt: "UniMol", x: 165, y: 120, sizePct: 13.5 },
  { id: "columbia", src: "/logos/columbia.svg", alt: "Columbia University", x: 300, y: 105, sizePct: 14.2 },
  { id: "awf", src: "/logos/awf-warsaw.png", alt: "AWF Warszawa", x: 245, y: 230, sizePct: 14.2 },
  { id: "ecss", src: "/logos/ecss-logo.png", alt: "ECSS", x: 405, y: 185, sizePct: 13.2 },
  { id: "ejss", src: "/logos/ejss.svg", alt: "European Journal of Sport Science", x: 350, y: 315, sizePct: 13.8 },
  { id: "sismes", src: "/logos/sismes-logo.png", alt: "SISMES", x: 445, y: 395, sizePct: 13.0 },
] as const;

const EDGES: ReadonlyArray<[number, number]> = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 4],
  [3, 5],
  [4, 5],
  [0, 4],
];

/**
 * Responsive quarter-circle motion graphic anchored at the top-right edge (mobile + desktop).
 * As the user scrolls down, collaboration lines connect the university/journal orbs
 * and then the whole graphic smoothly fades away.
 */
export function ResearchOrbitGraphic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Lines draw in early during scroll, then entire graphic dissolves softly
  const lineProgress = useTransform(scrollYProgress, [0, 0.45], [reduce ? 1 : 0.15, 1]);
  const lineOpacity = useTransform(scrollYProgress, [0, 0.25, 0.72, 1], [0.22, 0.9, 0.75, 0]);
  const groupOpacity = useTransform(scrollYProgress, [0, 0.58, 0.98], [1, 0.92, 0]);
  const groupScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none fixed top-14 right-0 z-0 h-[250px] w-[250px] overflow-hidden opacity-75 sm:top-0 sm:h-[360px] sm:w-[360px] sm:opacity-90 lg:h-[520px] lg:w-[520px] lg:opacity-100 xl:h-[560px] xl:w-[560px]"
    >
      <motion.div
        style={{ opacity: groupOpacity, scale: groupScale, transformOrigin: "top right" }}
        className="relative h-full w-full"
      >
        {/* Quarter-circle architectural arcs + scroll-connected network lines */}
        <svg viewBox="0 0 520 520" className="h-full w-full overflow-visible">
          <defs>
            <radialGradient id="research-quarter-glow" cx="100%" cy="0%" r="100%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft filled quarter circle starting from top edge to right edge */}
          <path d="M 40 0 A 480 480 0 0 0 520 480 L 520 0 Z" fill="url(#research-quarter-glow)" />

          {/* Concentric quarter-circle rings */}
          <path
            d="M 40 0 A 480 480 0 0 0 520 480"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.25"
            strokeDasharray="6 8"
          />
          <path
            d="M 160 0 A 360 360 0 0 0 520 360"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="1"
          />
          <path
            d="M 290 0 A 230 230 0 0 0 520 230"
            fill="none"
            stroke="#D1FAE5"
            strokeWidth="1.2"
          />

          {/* Collaboration network edges that connect on scroll */}
          {EDGES.map(([a, b], idx) => {
            const p1 = ORBIT_LOGOS[a];
            const p2 = ORBIT_LOGOS[b];
            return (
              <motion.line
                key={`${p1.id}-${p2.id}-${idx}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={idx % 2 === 0 ? "#059669" : "#2563EB"}
                strokeWidth="1.5"
                strokeLinecap="round"
                style={{ pathLength: lineProgress, opacity: lineOpacity }}
              />
            );
          })}
        </svg>

        {/* Moving Logo Orbs inside the quarter circle */}
        {ORBIT_LOGOS.map((logo, idx) => (
          <motion.div
            key={logo.id}
            style={{
              left: `${(logo.x / 520) * 100}%`,
              top: `${(logo.y / 520) * 100}%`,
              width: `${logo.sizePct}%`,
              height: `${logo.sizePct}%`,
            }}
            animate={
              reduce
                ? undefined
                : {
                    x: [0, idx % 2 === 0 ? 6 : -6, 0],
                    y: [0, idx % 2 === 0 ? -7 : 7, 0],
                  }
            }
            transition={{
              duration: 5.5 + idx * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border border-neutral-200/90 bg-white/95 p-1 sm:p-1.5 lg:p-2 shadow-[0_10px_28px_-10px_rgba(15,23,42,0.18)] backdrop-blur-md"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-full w-full object-contain"
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
