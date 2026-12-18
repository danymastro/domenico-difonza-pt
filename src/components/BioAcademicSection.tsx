"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { GraduationCap, Globe, Sparkles } from "lucide-react";
import type { AcademicDegree } from "@/lib/types";
import { academicBioData } from "@/lib/seed-data";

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
  logoClass?: string;
  description: string;
  dark?: boolean;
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

    return {
      id: deg.id,
      step: String(idx + 1).padStart(2, "0"),
      backdropYear,
      period: deg.period,
      badge: deg.grade || deg.badge,
      badgeClass: isColumbia
        ? "text-blue-200 bg-blue-500/20 border-blue-400/30"
        : isWarsaw
          ? "text-amber-800 bg-amber-50 border-amber-200/80"
          : deg.highlight
            ? "text-emerald-700 bg-emerald-50 border-emerald-200/70"
            : "text-neutral-800 bg-neutral-100 border-neutral-200",
      title: deg.title,
      institution: deg.institution,
      grade: deg.grade,
      logo: isColumbia
        ? "/logos/columbia-white.svg"
        : isUnimol
          ? "/logos/unimol.svg"
          : undefined,
      logoAlt: isColumbia ? "Columbia University" : isUnimol ? "UniMol" : undefined,
      logoClass: isColumbia
        ? "h-8 w-auto max-w-[220px] object-contain"
        : "h-12 w-12 sm:h-14 sm:w-14 object-contain",
      description: deg.description,
      dark: isColumbia,
      highlight: deg.highlight && !isColumbia,
    };
  });
}

export default function BioAcademicSection({ items }: { items?: AcademicDegree[] }) {
  const milestones = useMemo(
    () => toMilestones(items && items.length > 0 ? items : academicBioData),
    [items]
  );

  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [progressValue, setProgressValue] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const pad = window.innerWidth < 768 ? 16 : 48;
      const overflow = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + pad);
      setMaxTranslate(overflow);
    };

    const rafId = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 300);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [milestones.length]);

  // Guaranteed 0 -> 1 scroll progress: starts when outer top hits top, ends when outer bottom hits bottom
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
      <section className="sticky top-16 sm:top-[72px] flex h-[calc(100svh-64px)] sm:h-[calc(100svh-72px)] flex-col justify-center overflow-hidden py-4 sm:py-10">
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
        <div className="relative z-10 mx-auto mb-4 w-full max-w-[1440px] px-4 sm:mb-8 sm:px-6">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50 px-3.5 py-1.5 font-sans text-[11px] font-bold uppercase tracking-wider text-emerald-800 sm:mb-3 sm:text-xs">
              <GraduationCap className="h-3.5 w-3.5 text-emerald-600 sm:h-4 sm:w-4" />
              <span>Percorso Accademico &amp; Ricerca</span>
            </div>
            <h2 className="font-sans text-xl font-extrabold leading-[1.15] tracking-tight text-[#111111] sm:text-4xl md:text-5xl">
              Il rigore della ricerca clinica al servizio della tua salute.
            </h2>
          </div>
        </div>

        {/* Horizontal Timeline Track (driven by vertical scroll on mobile & desktop) */}
        <div className="relative z-10 w-full overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{ x: trackX, width: "max-content" }}
            className="relative flex items-stretch gap-4 px-4 sm:gap-8 sm:px-8 md:pl-16 md:pr-24 will-change-transform"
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

              return (
                <div
                  key={item.id}
                  className={`flex w-[84vw] max-w-[340px] shrink-0 flex-col transition-all duration-500 ease-out sm:w-[440px] sm:max-w-none md:w-[500px] ${
                    isActive ? "scale-100 opacity-100" : "scale-[0.96] opacity-75"
                  }`}
                >
                  {/* Timeline Node & Period Pill */}
                  <div className="relative z-10 mb-3 flex items-center gap-3 sm:mb-5">
                    <div
                      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold transition-all duration-300 sm:h-10 sm:w-10 ${
                        isActive
                          ? item.dark
                            ? "border-blue-400 bg-[#0F172A] text-blue-300 shadow-lg shadow-blue-500/30 ring-4 ring-blue-500/15"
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
                    className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-[28px] p-5 transition-all duration-500 sm:rounded-[34px] sm:p-8 ${
                      item.dark
                        ? "border border-white/15 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0A0F1D] text-white shadow-2xl shadow-blue-950/35"
                        : isActive
                          ? "border border-emerald-500/30 bg-white text-[#111111] shadow-xl shadow-black/[0.06]"
                          : "border border-neutral-200/80 bg-white/90 text-[#111111] shadow-sm"
                    }`}
                  >
                    <div className="relative z-10">
                      {/* Top Badge + Enlarged UniMol Logo */}
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 sm:mb-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider sm:text-[11px] ${item.badgeClass}`}
                        >
                          {(item.dark || item.id === "varsavia") && <Globe className="h-3.5 w-3.5" />}
                          <span>{item.badge}</span>
                        </span>

                        {item.logo && !item.dark && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.logo} alt={item.logoAlt || ""} className={item.logoClass} />
                        )}
                      </div>

                      {item.logo && item.dark && (
                        <div className="mb-3 sm:mb-4">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={item.logo} alt={item.logoAlt || ""} className={item.logoClass} />
                        </div>
                      )}

                      <h3
                        className={`mb-1.5 font-sans text-lg font-extrabold leading-snug sm:mb-2 sm:text-2xl ${
                          item.dark ? "text-white" : "text-[#111111]"
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p
                        className={`mb-3 font-sans text-xs font-semibold sm:mb-4 ${
                          item.dark
                            ? "font-mono uppercase tracking-wider text-blue-300"
                            : "text-neutral-500"
                        }`}
                      >
                        {item.institution}
                      </p>

                      <p
                        className={`font-sans text-[13px] leading-relaxed sm:text-sm ${
                          item.dark ? "text-neutral-300" : "text-neutral-600"
                        }`}
                      >
                        {item.description}
                      </p>

                      {item.highlight && (
                        <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200/70 bg-emerald-50/70 p-2.5 font-sans text-[11px] font-medium text-emerald-950 sm:mt-4 sm:p-3 sm:text-xs">
                          <Sparkles className="h-4 w-4 shrink-0 text-emerald-600" />
                          <span>Ricerca clinica attiva applicata ai percorsi DFD Studio</span>
                        </div>
                      )}
                    </div>

                    {item.dark && (
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-[90px]"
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
