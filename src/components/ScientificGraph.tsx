"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap } from "lucide-react";
gsap.registerPlugin(ScrollTrigger);

export default function ScientificGraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const path1Ref = useRef<SVGPathElement>(null);
  const path2Ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !path1Ref.current || !path2Ref.current) return;

    // Calculate path lengths for drawing animation
    const path1Length = path1Ref.current.getTotalLength();
    const path2Length = path2Ref.current.getTotalLength();

    gsap.set([path1Ref.current, path2Ref.current], {
      strokeDasharray: (i) => (i === 0 ? path1Length : path2Length),
      strokeDashoffset: (i) => (i === 0 ? path1Length : path2Length),
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 60%",
          end: "bottom 80%",
          scrub: 1,
        },
      });

      tl.to(path1Ref.current, {
        strokeDashoffset: 0,
        ease: "none",
        duration: 2,
      }, 0)
      .to(path2Ref.current, {
        strokeDashoffset: 0,
        ease: "none",
        duration: 2,
      }, 0.2)
      .fromTo(
        ".data-point",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, stagger: 0.2, duration: 0.5, ease: "back.out(1.5)" },
        0.5
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 px-4 sm:px-6 max-w-[1480px] mx-auto overflow-hidden">
      <div className="bg-[#111111] rounded-[44px] p-8 sm:p-14 md:p-20 relative text-white border border-neutral-800 shadow-2xl flex flex-col md:flex-row items-center gap-12">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="flex-1 relative z-10">
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-6">
            L'allenamento come scienza esatta.
          </h2>
          <p className="text-neutral-400 text-lg leading-relaxed font-sans max-w-md">
            I nostri protocolli sono basati sull'analisi del segnale elettromiografico (sEMG) e sulle curve forza-velocità per massimizzare il reclutamento delle fibre muscolari, azzerando il rischio infortuni.
          </p>
        </div>

        <div className="flex-1 relative z-10 w-full min-h-[300px] bg-neutral-900/50 backdrop-blur-sm rounded-[32px] border border-white/5 p-6 flex flex-col justify-end">
          {/* SVG Graph */}
          <div className="absolute inset-0 p-6 flex items-end">
            <svg
              viewBox="0 0 400 200"
              className="w-full h-full overflow-visible drop-shadow-xl"
              preserveAspectRatio="none"
            >
              {/* Grid Lines */}
              <g className="stroke-white/5" strokeWidth="1">
                <line x1="0" y1="50" x2="400" y2="50" />
                <line x1="0" y1="100" x2="400" y2="100" />
                <line x1="0" y1="150" x2="400" y2="150" />
              </g>

              {/* Data Path 1 (Gray/Subtle) */}
              <path
                ref={path1Ref}
                d="M 0 180 Q 50 160, 100 170 T 200 130 T 300 150 T 400 120"
                fill="none"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Data Path 2 (Emerald/Active) */}
              <path
                ref={path2Ref}
                d="M 0 150 C 60 150, 80 50, 150 40 C 220 30, 260 120, 320 100 C 360 80, 380 30, 400 20"
                fill="none"
                stroke="#34d399"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Data Points */}
              <circle cx="150" cy="40" r="6" className="data-point fill-[#111111] stroke-emerald-400" strokeWidth="3" />
              <circle cx="320" cy="100" r="6" className="data-point fill-[#111111] stroke-emerald-400" strokeWidth="3" />
              <circle cx="400" cy="20" r="6" className="data-point fill-[#111111] stroke-emerald-400" strokeWidth="3" />
            </svg>
          </div>

          <div className="relative z-20 flex justify-between w-full text-[10px] font-mono text-neutral-500 mt-auto uppercase tracking-wider">
            <span>Peak Activation</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <Zap className="w-3 h-3" />
              98.4% MVC
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
