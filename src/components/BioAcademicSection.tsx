"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { GraduationCap, Globe, Sparkles } from "lucide-react";
import type { AcademicDegree } from "@/lib/types";
import { academicBioData } from "@/lib/seed-data";

interface FullCardTheme {
  card: string;
  badge: string;
  institution: string;
  desc: string;
  nodeActive: string;
  glow: string;
}

const FULL_CARD_THEMES: Record<string, FullCardTheme> = {
  blue: {
    card: "border border-blue-400/25 bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#0A1020] text-white shadow-2xl shadow-blue-950/35",
    badge: "text-blue-200 bg-blue-500/20 border-blue-400/35",
    institution: "text-blue-200/90",
    desc: "text-blue-50/85",
    nodeActive: "border-blue-400 bg-[#0F172A] text-blue-200 shadow-lg shadow-blue-500/30 ring-4 ring-blue-500/15",
    glow: "bg-blue-500/25",
  },
  emerald: {
    card: "border border-emerald-400/25 bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#022C22] text-white shadow-2xl shadow-emerald-950/35",
    badge: "text-emerald-100 bg-emerald-400/20 border-emerald-300/35",
    institution: "text-emerald-200/90",
    desc: "text-emerald-50/85",
    nodeActive: "border-emerald-400 bg-emerald-700 text-white shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-500/15",
    glow: "bg-emerald-400/25",
  },
  indigo: {
    card: "border border-indigo-400/25 bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#0F0D2E] text-white shadow-2xl shadow-indigo-950/35",
    badge: "text-indigo-200 bg-indigo-400/20 border-indigo-300/35",
    institution: "text-indigo-200/90",
    desc: "text-indigo-50/85",
    nodeActive: "border-indigo-400 bg-indigo-900 text-indigo-100 shadow-lg shadow-indigo-500/30 ring-4 ring-indigo-500/15",
    glow: "bg-indigo-400/25",
  },
  amber: {
    card: "border border-amber-400/25 bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#451A03] text-white shadow-2xl shadow-amber-950/35",
    badge: "text-amber-100 bg-amber-400/20 border-amber-300/35",
    institution: "text-amber-200/90",
    desc: "text-amber-50/85",
    nodeActive: "border-amber-400 bg-amber-800 text-amber-100 shadow-lg shadow-amber-500/30 ring-4 ring-amber-500/15",
    glow: "bg-amber-400/25",
  },
  rose: {
    card: "border border-rose-400/25 bg-gradient-to-br from-[#881337] via-[#9F1239] to-[#4C0519] text-white shadow-2xl shadow-rose-950/35",
    badge: "text-rose-100 bg-rose-400/20 border-rose-300/35",
    institution: "text-rose-200/90",
    desc: "text-rose-50/85",
    nodeActive: "border-rose-400 bg-rose-900 text-rose-100 shadow-lg shadow-rose-500/30 ring-4 ring-rose-500/15",
    glow: "bg-rose-400/25",
  },
  teal: {
    card: "border border-teal-400/25 bg-gradient-to-br from-[#134E4A] via-[#115E59] to-[#042F2E] text-white shadow-2xl shadow-teal-950/35",
    badge: "text-teal-100 bg-teal-400/20 border-teal-300/35",
    institution: "text-teal-200/90",
    desc: "text-teal-50/85",
    nodeActive: "border-teal-400 bg-teal-800 text-teal-100 shadow-lg shadow-teal-500/30 ring-4 ring-teal-500/15",
    glow: "bg-teal-400/25",
  },
  slate: {
    card: "border border-slate-400/25 bg-gradient-to-br from-[#1E293B] via-[#334155] to-[#0F172A] text-white shadow-2xl shadow-slate-950/35",
    badge: "text-slate-100 bg-slate-400/20 border-slate-300/35",
    institution: "text-slate-200/90",
    desc: "text-slate-100/85",
    nodeActive: "border-slate-400 bg-slate-800 text-slate-100 shadow-lg shadow-slate-500/30 ring-4 ring-slate-500/15",
    glow: "bg-slate-400/25",
  },
};

interface TimelineMilestone {
  id: string;
  step: string;
  backdropYear: string;
  period: string;
  badge: string;
  badgeClass: string;
  title: string;
  institution: string;
  grade?: string;
  logo?: string;
  logoAlt?: string;
  isWhiteLogo?: boolean;
  description: string;
  theme?: FullCardTheme;
  isInternational?: boolean;
  highlight?: boolean;
}

function toMilestones(degrees: AcademicDegree[]): TimelineMilestone[] {
  return degrees.map((deg, idx) => {
    const isColumbia =
      deg.id.toLowerCase().includes("columbia") ||
      deg.institution.toLowerCase().includes("columbia");
    const isWarsaw =
      deg.id.toLowerCase().includes("varsavia") ||
      deg.institution.toLowerCase().includes("awf") ||
      deg.institution.toLowerCase().includes("varsavia");
    const isUnimol = deg.institution.toLowerCase().includes("molise");
    const yearMatch = deg.period.match(/\d{4}/);
    const backdropYear = isColumbia
      ? "NYC"
      : isWarsaw
        ? "AWF"
        : deg.title.toLowerCase().includes("dottorato")
          ? "PhD"
          : yearMatch
            ? yearMatch[0]
            : `0${idx + 1}`;

    const theme =
      deg.color && FULL_CARD_THEMES[deg.color]
        ? FULL_CARD_THEMES[deg.color]
        : isColumbia
          ? FULL_CARD_THEMES.blue
          : undefined;

    const badgeClass = theme
      ? theme.badge
      : isWarsaw
        ? "text-amber-800 bg-amber-50 border-amber-200/80"
        : deg.highlight
          ? "text-emerald-700 bg-emerald-50 border-emerald-200/70"
          : "text-neutral-800 bg-neutral-100 border-neutral-200";

    const resolvedLogo =
      deg.logoUrl ||
      (isColumbia
        ? "/logos/columbia-white.svg"
        : isWarsaw
          ? "/logos/awf-warsaw.png"
          : isUnimol
            ? "/logos/unimol.svg"
            : undefined);

    return {
      id: deg.id,
      step: String(idx + 1).padStart(2, "0"),
      backdropYear,
      period: deg.period,
      badge: deg.grade || deg.badge,
      badgeClass,
      title: deg.title,
      institution: deg.institution,
      grade: deg.grade,
      logo: resolvedLogo,
      logoAlt: deg.logoUrl
        ? deg.institution
        : isColumbia
          ? "Columbia University"
          : isWarsaw
            ? "AWF Warszawa"
            : isUnimol
              ? "UniMol"
              : undefined,
      isWhiteLogo: Boolean(resolvedLogo && resolvedLogo.includes("columbia-white")),
      description: deg.description,
      theme,
      isInternational: isColumbia || isWarsaw,
      highlight: deg.highlight && !theme,
    };
  });
}

export default function BioAcademicSection({ items }: { items?: AcademicDegree[] }) {
  const milestones = useMemo(
    () => toMilestones(items && items.length > 0 ? items : academicBioData),
    [items]
  );

  const outerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [progressValue, setProgressValue] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      const overflow = Math.max(0, Math.ceil(track.scrollWidth - viewport.clientWidth));
      setMaxTranslate(overflow);
    };

    const rafId = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 300);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [milestones.length]);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.25,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  useMotionValueEvent(smoothProgress, "change", (p) => {
    setProgressValue(p);
    const idx = Math.min(
      milestones.length - 1,
      Math.max(0, Math.round(p * (milestones.length - 1)))
    );
    setActiveIndex(idx);
  });

  const currentMilestone = milestones[Math.min(activeIndex, milestones.length - 1)] ?? milestones[0];
  if (!currentMilestone) return null;

  return (
    <div
      ref={outerRef}
      id="bio"
      className="scroll-mt-16 relative border-t border-black/[0.06] bg-[#FAFAFA]"
      style={maxTranslate > 0 ? { height: `calc(100svh + ${maxTranslate}px)` } : undefined}
    >
      <section className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16 pb-3 sm:pt-[76px] sm:pb-8">
        {/* Giant Watermark Backdrop Year */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden select-none"
        >
          <span
            key={currentMilestone.backdropYear}
            className="font-sans text-[28vw] font-black leading-none tracking-tighter text-black/[0.03] transition-all duration-700 sm:text-[22vw]"
          >
            {currentMilestone.backdropYear}
          </span>
        </div>

        {/* Top Editorial Header */}
        <div className="relative z-10 mx-auto mb-3 w-full max-w-[1440px] px-4 sm:mb-7 sm:px-6">
          <div className="max-w-2xl">
            <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-emerald-800 sm:mb-3 sm:px-3.5 sm:py-1.5 sm:text-xs">
              <GraduationCap className="h-3.5 w-3.5 text-emerald-600 sm:h-4 sm:w-4" />
              <span>Percorso Accademico &amp; Ricerca</span>
            </div>
            <h2 className="font-sans text-lg font-extrabold leading-[1.15] tracking-tight text-[#111111] sm:text-4xl md:text-5xl">
              Il rigore della ricerca clinica al servizio della tua salute.
            </h2>
          </div>
        </div>

        {/* Horizontal Timeline Track (driven by vertical scroll on mobile & desktop) */}
        <div ref={viewportRef} className="relative z-10 w-full overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{ x: trackX, width: "max-content" }}
            className="relative flex items-stretch gap-4 px-5 sm:gap-8 sm:px-8 md:px-14 will-change-transform"
          >
            {/* Base timeline rail */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-8 right-8 top-[17px] h-[2px] bg-neutral-200 sm:top-[19px]"
            />
            {/* Live illuminated emerald rail */}
            <motion.div
              aria-hidden
              style={{ scaleX: smoothProgress }}
              className="pointer-events-none absolute left-8 right-8 top-[17px] h-[2px] origin-left bg-emerald-500 sm:top-[19px]"
            />

            {milestones.map((item, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;
              const isColored = Boolean(item.theme);

              return (
                <div
                  key={item.id}
                  className={`flex w-[84vw] max-w-[336px] shrink-0 flex-col transition-all duration-500 ease-out sm:w-[440px] sm:max-w-none md:w-[500px] ${
                    isActive ? "scale-100 opacity-100" : "scale-[0.96] opacity-75"
                  }`}
                >
                  {/* Timeline Node & Period Pill */}
                  <div className="relative z-10 mb-2.5 flex items-center gap-2.5 sm:mb-5 sm:gap-3">
                    <div
                      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold transition-all duration-300 sm:h-10 sm:w-10 ${
                        isActive
                          ? item.theme
                            ? item.theme.nodeActive
                            : "border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-500/15"
                          : isPassed
                            ? "border-emerald-500 bg-white text-emerald-700"
                            : "border-neutral-300 bg-white text-neutral-400"
                      }`}
                    >
                      {item.step}
                    </div>
                    <span
                      className={`rounded-full border px-3.5 py-1 font-mono text-xs font-bold transition-colors ${
                        isActive
                          ? "border-black/15 bg-[#111111] text-white"
                          : "border-black/[0.08] bg-white text-neutral-500"
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>

                  {/* Milestone Card */}
                  <article
                    className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-[24px] p-4 transition-all duration-500 sm:rounded-[34px] sm:p-8 ${
                      item.theme
                        ? item.theme.card
                        : isActive
                          ? "border border-emerald-500/30 bg-white text-[#111111] shadow-xl shadow-black/[0.06]"
                          : "border border-neutral-200/80 bg-white/90 text-[#111111] shadow-sm"
                    }`}
                  >
                    <div className="relative z-10">
                      {/* Top Badge + Institution Logo */}
                      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 sm:mb-4 sm:gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider sm:px-3 sm:py-1 sm:text-[11px] ${item.badgeClass}`}
                        >
                          {item.isInternational && <Globe className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
                          <span>{item.badge}</span>
                        </span>

                        {item.logo && !item.isWhiteLogo && (
                          <div
                            className={
                              isColored
                                ? "flex items-center justify-center rounded-xl bg-white p-1.5 shadow-sm"
                                : ""
                            }
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.logo}
                              alt={item.logoAlt || ""}
                              className="h-8 w-auto max-w-[130px] object-contain sm:h-10 sm:max-w-[160px]"
                            />
                          </div>
                        )}
                      </div>

                      {item.logo && item.isWhiteLogo && (
                        <div className="mb-2.5 sm:mb-4">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.logo}
                            alt={item.logoAlt || ""}
                            className="h-8 w-auto max-w-[220px] object-contain"
                          />
                        </div>
                      )}

                      <h3
                        className={`mb-1 font-sans text-base font-extrabold leading-snug sm:mb-2 sm:text-2xl ${
                          isColored ? "text-white" : "text-[#111111]"
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p
                        className={`mb-2 font-sans text-[11px] font-semibold leading-snug sm:mb-4 sm:text-xs ${
                          item.theme ? item.theme.institution : "text-neutral-500"
                        }`}
                      >
                        {item.institution}
                      </p>

                      <p
                        className={`font-sans text-[12px] leading-relaxed sm:text-sm ${
                          item.theme ? item.theme.desc : "text-neutral-600"
                        }`}
                      >
                        {item.description}
                      </p>

                      {item.highlight && (
                        <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50/70 p-2 font-sans text-[10.5px] font-medium leading-tight text-emerald-950 sm:mt-4 sm:p-3 sm:text-xs">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600 sm:h-4 sm:w-4" />
                          <span>Ricerca clinica attiva applicata ai percorsi DFD Studio</span>
                        </div>
                      )}
                    </div>

                    {item.theme && (
                      <div
                        aria-hidden
                        className={`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-[90px] ${item.theme.glow}`}
                      />
                    )}
                  </article>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Progress Bar + Step Dots */}
        <div className="relative z-10 mx-auto mt-4 flex w-full max-w-[1440px] flex-col items-center justify-between gap-2.5 px-4 sm:mt-6 sm:flex-row sm:gap-4 sm:px-6">
          <div className="flex w-full items-center gap-3 sm:w-auto">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200/90 sm:w-72 sm:flex-none">
              <div
                className="h-full origin-left rounded-full bg-emerald-500 transition-transform duration-75"
                style={{ transform: `scaleX(${progressValue})` }}
              />
            </div>
            <div className="flex items-center gap-1.5">
              {milestones.map((m, idx) => (
                <span
                  key={m.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-emerald-500"
                      : idx < activeIndex
                        ? "w-2 bg-emerald-300"
                        : "w-2 bg-neutral-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] text-neutral-500 sm:text-xs">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>Scorri per avanzare nella timeline</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
