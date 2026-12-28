"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { Award, Calendar, Globe, MapPin, Users } from "lucide-react";
import { initialConferences } from "@/lib/seed-data";
import type { ConferencePresentation } from "@/lib/types";

interface ConfCardTheme {
  card: string;
  badge: string;
  eventText: string;
  topicBox: string;
  topicLabel: string;
  topicText: string;
  footerBorder: string;
  footerText: string;
  nodeActive: string;
  glow: string;
}

const CONF_FULL_THEMES: Record<string, ConfCardTheme> = {
  blue: {
    card: "border border-blue-400/25 bg-gradient-to-br from-[#0F172A] via-[#1E3A5F] to-[#0A1020] text-white shadow-2xl shadow-blue-950/35",
    badge: "border-blue-400/35 bg-blue-500/20 text-blue-200",
    eventText: "text-blue-300",
    topicBox: "border-white/15 bg-white/[0.07]",
    topicLabel: "text-blue-200/80",
    topicText: "text-blue-50",
    footerBorder: "border-white/10",
    footerText: "text-blue-100/80",
    nodeActive: "border-blue-400 bg-[#0F172A] text-blue-200 shadow-lg shadow-blue-500/30 ring-4 ring-blue-500/15",
    glow: "bg-blue-500/25",
  },
  emerald: {
    card: "border border-emerald-400/25 bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#022C22] text-white shadow-2xl shadow-emerald-950/35",
    badge: "border-emerald-300/35 bg-emerald-400/20 text-emerald-100",
    eventText: "text-emerald-200",
    topicBox: "border-white/15 bg-white/[0.07]",
    topicLabel: "text-emerald-200/80",
    topicText: "text-emerald-50",
    footerBorder: "border-white/10",
    footerText: "text-emerald-100/80",
    nodeActive: "border-emerald-400 bg-emerald-700 text-white shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-500/15",
    glow: "bg-emerald-400/25",
  },
  indigo: {
    card: "border border-indigo-400/25 bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#0F0D2E] text-white shadow-2xl shadow-indigo-950/35",
    badge: "border-indigo-300/35 bg-indigo-400/20 text-indigo-100",
    eventText: "text-indigo-200",
    topicBox: "border-white/15 bg-white/[0.07]",
    topicLabel: "text-indigo-200/80",
    topicText: "text-indigo-50",
    footerBorder: "border-white/10",
    footerText: "text-indigo-100/80",
    nodeActive: "border-indigo-400 bg-indigo-900 text-indigo-100 shadow-lg shadow-indigo-500/30 ring-4 ring-indigo-500/15",
    glow: "bg-indigo-400/25",
  },
  amber: {
    card: "border border-amber-400/25 bg-gradient-to-br from-[#78350F] via-[#92400E] to-[#451A03] text-white shadow-2xl shadow-amber-950/35",
    badge: "border-amber-300/35 bg-amber-400/20 text-amber-100",
    eventText: "text-amber-200",
    topicBox: "border-white/15 bg-white/[0.07]",
    topicLabel: "text-amber-200/80",
    topicText: "text-amber-50",
    footerBorder: "border-white/10",
    footerText: "text-amber-100/80",
    nodeActive: "border-amber-400 bg-amber-800 text-amber-100 shadow-lg shadow-amber-500/30 ring-4 ring-amber-500/15",
    glow: "bg-amber-400/25",
  },
  rose: {
    card: "border border-rose-400/25 bg-gradient-to-br from-[#881337] via-[#9F1239] to-[#4C0519] text-white shadow-2xl shadow-rose-950/35",
    badge: "border-rose-300/35 bg-rose-400/20 text-rose-100",
    eventText: "text-rose-200",
    topicBox: "border-white/15 bg-white/[0.07]",
    topicLabel: "text-rose-200/80",
    topicText: "text-rose-50",
    footerBorder: "border-white/10",
    footerText: "text-rose-100/80",
    nodeActive: "border-rose-400 bg-rose-900 text-rose-100 shadow-lg shadow-rose-500/30 ring-4 ring-rose-500/15",
    glow: "bg-rose-400/25",
  },
  teal: {
    card: "border border-teal-400/25 bg-gradient-to-br from-[#134E4A] via-[#115E59] to-[#042F2E] text-white shadow-2xl shadow-teal-950/35",
    badge: "border-teal-300/35 bg-teal-400/20 text-teal-100",
    eventText: "text-teal-200",
    topicBox: "border-white/15 bg-white/[0.07]",
    topicLabel: "text-teal-200/80",
    topicText: "text-teal-50",
    footerBorder: "border-white/10",
    footerText: "text-teal-100/80",
    nodeActive: "border-teal-400 bg-teal-800 text-teal-100 shadow-lg shadow-teal-500/30 ring-4 ring-teal-500/15",
    glow: "bg-teal-400/25",
  },
  slate: {
    card: "border border-slate-400/25 bg-gradient-to-br from-[#1E293B] via-[#334155] to-[#0F172A] text-white shadow-2xl shadow-slate-950/35",
    badge: "border-slate-300/35 bg-slate-400/20 text-slate-100",
    eventText: "text-slate-200",
    topicBox: "border-white/15 bg-white/[0.07]",
    topicLabel: "text-slate-200/80",
    topicText: "text-slate-50",
    footerBorder: "border-white/10",
    footerText: "text-slate-200/80",
    nodeActive: "border-slate-400 bg-slate-800 text-slate-100 shadow-lg shadow-slate-500/30 ring-4 ring-slate-500/15",
    glow: "bg-slate-400/25",
  },
};

function resolveConferenceLogo(conf: ConferencePresentation): string | undefined {
  if (conf.logoUrl) return conf.logoUrl;
  const hay = `${conf.event} ${conf.badge} ${conf.title}`.toLowerCase();
  if (hay.includes("ecss")) return "/logos/ecss-logo.png";
  if (hay.includes("sismes")) return "/logos/sismes-logo.png";
  if (hay.includes("pro.ben") || hay.includes("proben") || hay.includes("pro-ben")) {
    return "/logos/proben.jpg";
  }
  return undefined;
}

export default function ConferencesSection() {
  const [conferences, setConferences] = useState<ConferencePresentation[]>(initialConferences);

  useEffect(() => {
    let active = true;
    fetch("/api/conferences")
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setConferences(data);
        }
      })
      .catch(() => {
        // Fallback already set to initialConferences
      });
    return () => {
      active = false;
    };
  }, []);

  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [progressValue, setProgressValue] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const measure = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (desktop && trackRef.current) {
        const overflow = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 48);
        setMaxTranslate(overflow);
      } else {
        setMaxTranslate(0);
      }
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
  }, [conferences.length]);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.25,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  useMotionValueEvent(smoothProgress, "change", (p) => {
    setProgressValue(p);
    const idx = Math.min(
      conferences.length - 1,
      Math.max(0, Math.round(p * (conferences.length - 1)))
    );
    setActiveIndex(idx);
  });

  const currentConf = conferences[Math.min(activeIndex, conferences.length - 1)] ?? conferences[0];
  const backdropYear = currentConf?.date.match(/\d{4}/)?.[0] ?? "2025";

  return (
    <div
      ref={outerRef}
      id="congressi"
      className="scroll-mt-16 relative border-y border-black/[0.06] bg-[#F7F8FA]"
      style={isDesktop && maxTranslate > 0 ? { height: `calc(100svh + ${maxTranslate}px)` } : undefined}
    >
      <section className="relative flex flex-col justify-center py-12 sm:py-16 md:sticky md:top-0 md:h-[100svh] md:overflow-hidden md:pt-[76px] md:pb-8">
        {/* Giant Watermark Year */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden select-none"
        >
          <span
            key={backdropYear}
            className="font-sans text-[28vw] font-black leading-none tracking-tighter text-black/[0.03] transition-all duration-700 sm:text-[22vw]"
          >
            {backdropYear}
          </span>
        </div>

        {/* Header */}
        <div className="relative z-10 mx-auto mb-6 w-full max-w-[1440px] px-4 sm:px-6 md:mb-8">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50 px-3.5 py-1.5 font-sans text-xs font-bold uppercase tracking-wider text-emerald-800">
              <Award className="h-4 w-4 text-emerald-600" />
              <span>Portfolio Scientifico</span>
            </div>
            <h2 className="font-sans text-2xl font-extrabold leading-[1.1] tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
              Congressi Internazionali &amp; Conferenze Scientifiche
            </h2>
          </div>
        </div>

        {/* Horizontal Timeline Track */}
        <div className="relative z-10 w-full overflow-x-auto md:overflow-x-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <motion.div
            ref={trackRef}
            style={isDesktop ? { x: trackX, width: "max-content" } : { width: "max-content" }}
            className="relative flex snap-x snap-mandatory md:snap-none items-stretch gap-6 px-4 sm:gap-8 sm:px-8 md:pl-16 md:pr-24 will-change-transform"
          >
            {/* Base timeline rail */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-8 right-8 top-[19px] h-[2px] bg-neutral-200"
            />
            {/* Illuminated emerald rail */}
            <motion.div
              aria-hidden
              style={isDesktop ? { scaleX: smoothProgress } : { scaleX: 1 }}
              className="pointer-events-none absolute left-8 right-8 top-[19px] h-[2px] origin-left bg-emerald-500"
            />

            {conferences.map((conf, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;
              const isOral = conf.type === "Presentazione Orale";
              const isInvited = conf.type === "Invited Speaker";
              const theme =
                conf.color && CONF_FULL_THEMES[conf.color]
                  ? CONF_FULL_THEMES[conf.color]
                  : conf.international
                    ? CONF_FULL_THEMES.blue
                    : undefined;
              const isColored = Boolean(theme);
              const logoSrc = resolveConferenceLogo(conf);

              return (
                <div
                  key={conf.id}
                  className={`flex snap-start w-[86vw] max-w-[360px] shrink-0 flex-col transition-all duration-500 ease-out sm:w-[440px] sm:max-w-none md:w-[500px] ${
                    isActive ? "scale-100 opacity-100" : "md:scale-[0.96] md:opacity-75"
                  }`}
                >
                  {/* Timeline Node & Date Pill */}
                  <div className="relative z-10 mb-5 flex items-center gap-3">
                    <div
                      className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold transition-all duration-300 ${
                        isActive
                          ? theme
                            ? theme.nodeActive
                            : "border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-500/15"
                          : isPassed
                            ? "border-emerald-500 bg-white text-emerald-700"
                            : "border-neutral-300 bg-white text-neutral-400"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-xs font-bold transition-colors ${
                        isActive
                          ? "border-black/15 bg-[#111111] text-white"
                          : "border-black/[0.08] bg-white text-neutral-500"
                      }`}
                    >
                      <Calendar className="h-3 w-3" />
                      <span>{conf.date}</span>
                    </span>
                  </div>

                  {/* Conference Card */}
                  <article
                    className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-[28px] p-6 transition-all duration-500 sm:rounded-[34px] sm:p-8 ${
                      theme
                        ? theme.card
                        : isActive
                          ? "border border-emerald-500/30 bg-white text-[#111111] shadow-xl shadow-black/[0.06]"
                          : "border border-neutral-200/80 bg-white/95 text-[#111111] shadow-sm"
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                            theme
                              ? theme.badge
                              : isInvited
                                ? "border-purple-200 bg-purple-50 text-purple-800"
                                : isOral
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                  : "border-blue-200 bg-blue-50 text-blue-800"
                          }`}
                        >
                          {conf.international && <Globe className="h-3.5 w-3.5" />}
                          <span>{conf.type}</span>
                        </span>

                        {logoSrc && (
                          <div
                            className={
                              isColored
                                ? "flex items-center justify-center rounded-xl bg-white p-1.5 shadow-sm"
                                : "flex items-center justify-center rounded-xl bg-neutral-50 p-1.5 border border-neutral-100"
                            }
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={logoSrc}
                              alt={conf.event}
                              className="h-7 w-auto max-w-[130px] object-contain sm:h-9 sm:max-w-[160px]"
                            />
                          </div>
                        )}
                      </div>

                      <p
                        className={`mb-2 font-sans text-xs font-bold uppercase tracking-wider ${
                          theme ? theme.eventText : "text-neutral-500"
                        }`}
                      >
                        {conf.event}
                      </p>

                      <h3
                        className={`mb-4 font-sans text-lg font-extrabold leading-snug sm:text-xl ${
                          isColored ? "text-white" : "text-[#111111]"
                        }`}
                      >
                        {conf.title}
                      </h3>

                      <div
                        className={`rounded-2xl border p-3.5 ${
                          theme ? theme.topicBox : "border-neutral-200/70 bg-neutral-50"
                        }`}
                      >
                        <div
                          className={`mb-1 font-mono text-[10px] font-bold uppercase tracking-widest ${
                            theme ? theme.topicLabel : "text-neutral-400"
                          }`}
                        >
                          AMBITO SCIENTIFICO
                        </div>
                        <div
                          className={`font-sans text-xs font-semibold sm:text-sm ${
                            theme ? theme.topicText : "text-neutral-800"
                          }`}
                        >
                          {conf.topic}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`relative z-10 mt-5 space-y-2 border-t pt-4 ${
                        theme ? theme.footerBorder : "border-neutral-100"
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 font-sans text-xs ${
                          theme ? theme.footerText : "text-neutral-500"
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        <span>{conf.edition}</span>
                      </div>
                      <div
                        className={`flex items-center gap-2 truncate font-sans text-xs ${
                          theme ? theme.footerText : "text-neutral-500"
                        }`}
                        title={conf.authors}
                      >
                        <Users className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        <span className="truncate">{conf.authors}</span>
                      </div>
                    </div>

                    {theme && (
                      <div
                        aria-hidden
                        className={`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-[90px] ${theme.glow}`}
                      />
                    )}
                  </article>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Progress Bar + Step Dots */}
        <div className="relative z-10 mx-auto mt-6 hidden md:flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex w-full items-center gap-3 sm:w-auto">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200/90 sm:w-72 sm:flex-none">
              <div
                className="h-full origin-left rounded-full bg-emerald-500 transition-transform duration-75"
                style={{ transform: `scaleX(${progressValue})` }}
              />
            </div>
            <div className="flex items-center gap-1.5">
              {conferences.map((c, idx) => (
                <span
                  key={c.id}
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

          <div className="flex items-center gap-3 font-mono text-xs text-neutral-500">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>Scorri per avanzare nei congressi</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
