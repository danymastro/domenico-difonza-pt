"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, Zap } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function AnimatedScientificBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const path1Ref = useRef<SVGPathElement>(null);
  const path2Ref = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !path1Ref.current || !path2Ref.current) return;

    const path1 = path1Ref.current;
    const path2 = path2Ref.current;
    const area = areaRef.current;

    const path1Length = path1.getTotalLength();
    const path2Length = path2.getTotalLength();

    gsap.set(path1, {
      strokeDasharray: path1Length,
      strokeDashoffset: path1Length,
    });

    gsap.set(path2, {
      strokeDasharray: path2Length,
      strokeDashoffset: path2Length,
    });

    if (area) {
      gsap.set(area, { opacity: 0 });
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "bottom 30%",
          scrub: 1.2,
        },
      });

      // Animate background reference curve
      tl.to(
        path1,
        {
          strokeDashoffset: 0,
          ease: "none",
          duration: 2,
        },
        0
      );

      // Animate primary sEMG/biomechanical curve
      tl.to(
        path2,
        {
          strokeDashoffset: 0,
          ease: "none",
          duration: 2,
        },
        0.1
      );

      // Fade in subtle glowing area gradient
      if (area) {
        tl.to(
          area,
          {
            opacity: 0.35,
            ease: "power1.inOut",
            duration: 1.5,
          },
          0.3
        );
      }

      // Pop in data points along the curve
      tl.fromTo(
        ".graph-node",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.25,
          duration: 0.6,
          ease: "back.out(2)",
        },
        0.4
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-12 md:py-18 px-4 sm:px-6 max-w-[1480px] mx-auto overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="relative w-full h-[240px] sm:h-[290px] md:h-[340px] rounded-[36px] sm:rounded-[44px] bg-[#0E0F12] border border-white/[0.08] shadow-2xl overflow-hidden flex flex-col justify-between p-6 sm:p-8">
        
        {/* Ambient Neon Glows */}
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[80%] bg-emerald-500/12 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[40%] h-[60%] bg-emerald-400/8 rounded-full blur-[90px] pointer-events-none" />

        {/* Top Minimalist Telemetry Bar (No Marketing Copy) */}
        <div className="relative z-20 flex items-center justify-between text-[11px] font-mono text-neutral-400 tracking-wider uppercase">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-neutral-300 font-semibold flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span>sEMG Telemetry // Kinematic Analysis</span>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-neutral-500 text-[10px]">
            <span>SAMPLING RATE: 2000 HZ</span>
            <span>•</span>
            <span>BANDPASS: 20-450 HZ</span>
          </div>
        </div>

        {/* Full-Bleed Animated SVG Graph Canvas */}
        <div className="absolute inset-x-0 bottom-0 top-12 sm:top-14 px-4 sm:px-8 pb-4 flex items-end overflow-hidden">
          <svg
            viewBox="0 0 1000 240"
            className="w-full h-full overflow-visible drop-shadow-2xl"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="emeraldGraphGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                <stop offset="60%" stopColor="#059669" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#047857" stopOpacity="0" />
              </linearGradient>

              <filter id="emeraldGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="glow" />
                <feComposite in="SourceGraphic" in2="glow" operator="over" />
              </filter>
            </defs>

            {/* Subtle Grid Lines */}
            <g className="stroke-white/[0.05]" strokeWidth="1" strokeDasharray="4 4">
              <line x1="0" y1="40" x2="1000" y2="40" />
              <line x1="0" y1="90" x2="1000" y2="90" />
              <line x1="0" y1="140" x2="1000" y2="140" />
              <line x1="0" y1="190" x2="1000" y2="190" />
              <line x1="250" y1="0" x2="250" y2="240" />
              <line x1="500" y1="0" x2="500" y2="240" />
              <line x1="750" y1="0" x2="750" y2="240" />
            </g>

            {/* Gradient Area under Active Curve */}
            <path
              ref={areaRef}
              d="M 0 180 C 100 180, 140 140, 220 130 C 290 120, 330 60, 420 50 C 510 40, 560 140, 660 110 C 740 85, 820 40, 900 35 C 950 32, 980 60, 1000 50 L 1000 240 L 0 240 Z"
              fill="url(#emeraldGraphGradient)"
            />

            {/* Path 1: Baseline Reference Curve (Subtle Gray/White) */}
            <path
              ref={path1Ref}
              d="M 0 195 C 150 195, 200 165, 300 170 C 420 175, 480 135, 600 145 C 720 155, 820 120, 1000 130"
              fill="none"
              stroke="rgba(255, 255, 255, 0.15)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Path 2: Active sEMG Recruitment Curve (Glowing Emerald) */}
            <path
              ref={path2Ref}
              d="M 0 180 C 100 180, 140 140, 220 130 C 290 120, 330 60, 420 50 C 510 40, 560 140, 660 110 C 740 85, 820 40, 900 35 C 950 32, 980 60, 1000 50"
              fill="none"
              stroke="#34d399"
              strokeWidth="4"
              strokeLinecap="round"
              filter="url(#emeraldGlow)"
            />

            {/* Interactive Data Points along the curve */}
            <g className="graph-node origin-center">
              <circle cx="220" cy="130" r="10" className="fill-emerald-500/20" />
              <circle cx="220" cy="130" r="5" className="fill-[#0E0F12] stroke-emerald-400" strokeWidth="2.5" />
            </g>

            <g className="graph-node origin-center">
              <circle cx="420" cy="50" r="12" className="fill-emerald-500/25" />
              <circle cx="420" cy="50" r="6" className="fill-[#0E0F12] stroke-emerald-400" strokeWidth="3" />
            </g>

            <g className="graph-node origin-center">
              <circle cx="660" cy="110" r="10" className="fill-emerald-500/20" />
              <circle cx="660" cy="110" r="5" className="fill-[#0E0F12] stroke-emerald-400" strokeWidth="2.5" />
            </g>

            <g className="graph-node origin-center">
              <circle cx="900" cy="35" r="14" className="fill-emerald-500/30 animate-pulse" />
              <circle cx="900" cy="35" r="6.5" className="fill-[#0E0F12] stroke-emerald-300" strokeWidth="3" />
            </g>
          </svg>
        </div>

        {/* Bottom Technical Readout (No Marketing Copy) */}
        <div className="relative z-20 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-neutral-400 pt-2 border-t border-white/[0.06]">
          <span className="text-neutral-500">BILATERAL SYMMETRY: 99.2%</span>
          <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <Zap className="w-3.5 h-3.5 fill-emerald-400/30 text-emerald-400" />
            <span>PEAK ACTIVATION: 98.4% MVC</span>
          </div>
        </div>

      </div>
    </section>
  );
}
