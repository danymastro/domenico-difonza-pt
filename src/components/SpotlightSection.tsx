"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, Zap, ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function SpotlightSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const innerContentRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    const header = headerRef.current;

    if (!wrapper || !card || !header) return;

    if (isMobile) {
      gsap.set(card, { scale: 1, y: 0, borderRadius: 32 });
      gsap.set(header, { opacity: 1, y: 0 });
      return;
    }

    const calculateScale = () => {
      const cardRect = card.getBoundingClientRect();
      const scaleX = window.innerWidth / (cardRect.width || 1000);
      const scaleY = window.innerHeight / (cardRect.height || 550);
      return Math.max(scaleX, scaleY) * 1.05;
    };

    let targetScale = calculateScale();

    const handleResize = () => {
      targetScale = calculateScale();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "center center",
          end: "+=2200",
          scrub: 1.2,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
      });

      // 1. Scale card to fill screen & fade out header
      tl.to(card, {
        scale: targetScale,
        y: 0,
        borderRadius: 0,
        ease: "power2.inOut",
        duration: 1.2,
        force3D: true,
      })
      .to(header, {
        opacity: 0,
        y: -80,
        scale: 0.95,
        ease: "power2.inOut",
        duration: 0.6,
      }, 0)
      // 2. Animate inner HUD elements inside card
      .fromTo(".spotlight-hud-item", {
        opacity: 0,
        scale: 0.9,
        y: 20,
      }, {
        opacity: 1,
        scale: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
      }, "-=0.4")
      // 3. Hold
      .to(card, {
        duration: 0.6,
      })
      // 4. Return to rounded card state
      .to(card, {
        scale: 1,
        y: 40,
        borderRadius: 40,
        ease: "power2.inOut",
        duration: 1.2,
        force3D: true,
      })
      .to(header, {
        opacity: 1,
        y: 0,
        scale: 1,
        ease: "power2.out",
        duration: 0.6,
      }, ">-0.4");
    }, wrapper);

    return () => {
      window.removeEventListener("resize", handleResize);
      ctx.revert();
    };
  }, [isMobile]);

  return (
    <section className="relative bg-[#0A0A0A] text-white py-16 md:py-24 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div
        ref={wrapperRef}
        className="relative w-full min-h-[90vh] md:h-[100vh] flex flex-col items-center justify-center overflow-hidden px-4"
      >
        {/* Header (Top) */}
        <div
          ref={headerRef}
          className="text-center z-10 max-w-3xl mx-auto mb-8 md:mb-12 pointer-events-none"
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-sans font-extrabold tracking-tight text-white mb-3 leading-[1.05]">
            Spotlight <span className="font-light text-neutral-300">Biomeccanica</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl font-normal text-neutral-400 max-w-xl mx-auto font-sans">
            Scrolla per esplorare la tecnologia di analisi elettromiografica e valutazione funzionale su misura.
          </p>
        </div>

        {/* Card (Scales up on scroll) */}
        <div
          ref={cardRef}
          className="relative bg-[#111215] border border-white/10 rounded-[32px] md:rounded-[44px] shadow-2xl shadow-black/80 overflow-hidden z-20"
          style={{
            width: "min(92vw, 1120px)",
            minHeight: isMobile ? "auto" : "min(65vh, 580px)",
            transformOrigin: "center center",
            willChange: "transform",
          }}
        >
          {/* Card Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Grid lines overlay */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Inner Content Grid */}
          <div
            ref={innerContentRef}
            className="relative z-10 p-6 sm:p-10 md:p-14 flex flex-col justify-between h-full min-h-[500px]"
          >
            {/* Top Bar inside Card */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
                </span>
                <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
                  DFD BIOMECHANICS LAB // LIVE MONITOR
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                <span>CAMPIONAMENTO: 2000 Hz</span>
                <span>•</span>
                <span>CANALI EMG: 8x</span>
              </div>
            </div>

            {/* Central Visual Showcase */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto py-6 items-center">
              {/* Left Column: Biomechanics Highlights */}
              <div className="lg:col-span-6 space-y-4">
                <div className="spotlight-hud-item inline-flex items-center gap-2 bg-white text-black px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase">
                  <Zap className="w-3.5 h-3.5 text-black" />
                  0% Sensazioni • 100% Misurazioni
                </div>
                <h3 className="spotlight-hud-item text-2xl sm:text-3xl md:text-5xl font-sans font-extrabold tracking-tight text-white leading-tight">
                  Analizziamo il segnale neuromuscolare prima di prescrivere ogni serie.
                </h3>
                <p className="spotlight-hud-item text-neutral-300 text-sm sm:text-base leading-relaxed font-sans">
                  Ogni curva di forza, ogni angolo di lavoro articolare viene calibrato sui tuoi vincoli morfologici. Niente dogmi da palestra: solo fisiologia dello sport ed evidenza accademica.
                </p>

                <div className="spotlight-hud-item flex flex-wrap gap-3 pt-2">
                  <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-2xl text-xs font-medium text-white">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Ottimizzazione Curve Resistenza
                  </div>
                  <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-2xl text-xs font-medium text-white">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Prevenzione Infortuni Spalla e Rachide
                  </div>
                </div>
              </div>

              {/* Right Column: Telemetry Widget */}
              <div className="lg:col-span-6">
                <div className="spotlight-hud-item bg-black/60 border border-white/10 rounded-3xl p-6 backdrop-blur-xl relative overflow-hidden shadow-2xl">
                  {/* Glowing Radar Arc */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-emerald-400" />
                      <span className="text-xs font-bold uppercase tracking-wider text-neutral-200">
                        Attivazione Neuromuscolare (sEMG)
                      </span>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      PEAK: 98.6%
                    </span>
                  </div>

                  {/* Simulated Waveform Bars */}
                  <div className="space-y-3 pt-2">
                    <div>
                      <div className="flex justify-between text-xs font-mono text-neutral-400 mb-1">
                        <span>Vasto Laterale (Fibre IIa/IIx)</span>
                        <span className="text-white font-bold">94%</span>
                      </div>
                      <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-400 h-full rounded-full w-[94%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono text-neutral-400 mb-1">
                        <span>Grande Gluteo (Momento di Braccio)</span>
                        <span className="text-white font-bold">89%</span>
                      </div>
                      <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-400 h-full rounded-full w-[89%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono text-neutral-400 mb-1">
                        <span>Fascia Lombare (Stress Compressione)</span>
                        <span className="text-emerald-400 font-bold">-62% (Sicuro)</span>
                      </div>
                      <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-blue-400 h-full rounded-full w-[38%]" />
                      </div>
                    </div>
                  </div>

                  {/* Metrics grid */}
                  <div className="grid grid-cols-3 gap-3 mt-6 pt-4 border-t border-white/10 text-center">
                    <div>
                      <div className="text-xl sm:text-2xl font-black text-white">2000+</div>
                      <div className="text-[10px] font-mono text-neutral-400 uppercase">Dati/Sec</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-black text-emerald-400">100%</div>
                      <div className="text-[10px] font-mono text-neutral-400 uppercase">Evidence</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-black text-white">0%</div>
                      <div className="text-[10px] font-mono text-neutral-400 uppercase">Casualità</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Card Footer with CTA */}
            <div className="spotlight-hud-item flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white text-sm">
                  PhD
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Dott. Domenico Di Fonza</div>
                  <div className="text-xs text-neutral-400 font-sans">Ricercatore Biomeccanico & Chinesiologo</div>
                </div>
              </div>

              <Link
                href="#contatti"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors shadow-lg hover:scale-105 active:scale-95 duration-200"
              >
                <span>Prenota una Valutazione Scientifica</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
