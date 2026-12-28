"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  PlayCircle,
  ShoppingBasket,
  TrendingUp,
  Utensils,
} from "lucide-react";
import { Iphone } from "@/components/ui/iphone";
import DFDAppBento from "@/components/app/DFDAppBento";

const EASE = [0.22, 1, 0.36, 1] as const;

const APP_HIGHLIGHTS = [
  { title: "iOS & Android", desc: "Sempre con te in palestra" },
  { title: "Allenamento", desc: "Schede, video e carichi" },
  { title: "Alimentazione", desc: "Piano settimanale e spesa" },
  { title: "Inclusa", desc: "In ogni percorso DFD Studio" },
];

export default function AppPresentationPage() {
  const morphStageRef = useRef<HTMLDivElement>(null);

  // Apple-style scroll-driven morph: starts as the phone stage enters the screen
  const { scrollYProgress } = useScroll({
    target: morphStageRef,
    offset: ["start 75%", "end 85%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  // Phase 1 (0 -> 0.42): App Logo scales up and smoothly dissolves into the iPhone frame
  const iconScale = useTransform(smoothProgress, [0, 0.25, 0.46], [0.88, 1.12, 2.0]);
  const iconOpacity = useTransform(smoothProgress, [0, 0.28, 0.42], [1, 1, 0]);
  const iconY = useTransform(smoothProgress, [0, 0.42], [0, -18]);

  // Phase 2 (0.28 -> 0.68): Full iPhone emerges seamlessly from the expanded icon
  const phoneScale = useTransform(smoothProgress, [0.26, 0.66], [0.42, 1]);
  const phoneOpacity = useTransform(smoothProgress, [0.26, 0.5], [0, 1]);
  const phoneY = useTransform(smoothProgress, [0.26, 0.66], [64, 0]);

  // Phase 3 (0.56 -> 0.92): 4 side pop-ups glide in laterally, slightly overlapping the iPhone edges
  const popupLeft1X = useTransform(smoothProgress, [0.54, 0.82], [-90, 0]);
  const popupLeft1Opacity = useTransform(smoothProgress, [0.54, 0.76], [0, 1]);

  const popupRight1X = useTransform(smoothProgress, [0.6, 0.86], [90, 0]);
  const popupRight1Opacity = useTransform(smoothProgress, [0.6, 0.82], [0, 1]);

  const popupLeft2X = useTransform(smoothProgress, [0.66, 0.92], [-90, 0]);
  const popupLeft2Opacity = useTransform(smoothProgress, [0.66, 0.88], [0, 1]);

  const popupRight2X = useTransform(smoothProgress, [0.72, 0.96], [90, 0]);
  const popupRight2Opacity = useTransform(smoothProgress, [0.72, 0.94], [0, 1]);

  // Ambient glow intensifies during the morph
  const glowScale = useTransform(smoothProgress, [0, 0.45, 1], [0.85, 1.45, 1.25]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.45, 1], [0.45, 0.85, 0.35]);
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  return (
    <div className="min-h-screen bg-[#F7F7F7] font-sans text-[#111111] selection:bg-[#3C6328] selection:text-white overflow-x-clip">
      {/* HERO — rounded gradient panel */}
      <section className="px-3 pt-3 md:px-5 md:pt-5">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative mx-auto max-w-[1480px] rounded-[28px] bg-gradient-to-b from-[#171F14] via-[#2D4A1E] to-[#4C7A34] md:rounded-[36px]"
        >
          {/* soft animated light blobs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] md:rounded-[36px]">
            <motion.div
              aria-hidden
              animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.85, 0.55] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-[#B9FF4B]/20 blur-[110px]"
            />
            <motion.div
              aria-hidden
              animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.75, 0.45] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-24 top-10 h-[360px] w-[360px] rounded-full bg-[#B9FF4B]/15 blur-[110px]"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center px-4 pt-14 text-center md:pt-20">
            <motion.span
              initial={{ opacity: 0, y: 14, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.08 }}
              className="mb-6 rounded-full border border-[#B9FF4B]/40 bg-[#B9FF4B]/15 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md"
            >
              App DFD Studio
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.16 }}
              className="max-w-4xl text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl md:text-7xl"
            >
              Tutto quello di cui hai bisogno
              <br />
              all&apos;interno di un&apos;app.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.28 }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-white/85 md:text-base"
            >
              Dimentica i vecchi PDF. Segui l&apos;allenamento in tempo reale, consulta il piano
              alimentare settimanale e genera automaticamente la lista della spesa.
            </motion.p>

            {/* Glass CTA bar */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.38 }}
              className="mt-8 flex w-full max-w-md items-center justify-between gap-3 rounded-full border border-white/20 bg-white/10 p-1.5 pl-6 shadow-lg backdrop-blur-xl"
            >
              <span className="truncate text-xs font-medium text-white">
                Inclusa in ogni percorso DFD Studio
              </span>
              <Link
                href="/#contatti"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B9FF4B] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#171F14] shadow-sm transition-transform hover:scale-[1.03] active:scale-95"
              >
                Prenota ora
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            {/* Apple-Style Scroll-Driven Stage: Logo -> iPhone + 4 Side Pop-ups overlapping the phone */}
            <div ref={morphStageRef} className="relative mt-8 w-full h-[180vh] min-h-[960px]">
              <div className="sticky top-20 flex h-[calc(100svh-100px)] min-h-[580px] max-h-[740px] w-full flex-col items-center justify-center">
                {/* Ambient morph glow */}
                <motion.div
                  style={{ scale: glowScale, opacity: glowOpacity }}
                  aria-hidden
                  className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#B9FF4B]/30 blur-[75px] will-change-transform"
                />

                {/* Layer 1: App Icon that expands and morphs into the phone */}
                <motion.div
                  style={{ scale: iconScale, opacity: iconOpacity, y: iconY }}
                  className="pointer-events-none absolute flex flex-col items-center will-change-transform"
                >
                  <div className="relative rounded-[34px] p-1 shadow-[0_25px_70px_rgba(0,0,0,0.45)] ring-1 ring-white/25">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/app/dfd-app-icon.jpg"
                      alt="Icona App DFD Studio"
                      className="h-32 w-32 rounded-[30px] object-cover sm:h-40 sm:w-40"
                    />
                  </div>
                  <span className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                    DFD Studio
                  </span>
                  <motion.span
                    style={{ opacity: scrollHintOpacity }}
                    className="mt-2 text-[11px] font-medium text-white/60"
                  >
                    Scorri per aprire l&apos;app ↓
                  </motion.span>
                </motion.div>

                {/* Layer 2: iPhone + 4 Lateral Scroll Pop-ups slightly overlapping its edges */}
                <div className="relative flex items-center justify-center">
                  <motion.div
                    style={{ scale: phoneScale, opacity: phoneOpacity, y: phoneY }}
                    className="relative z-10 w-[250px] will-change-transform sm:w-[290px] md:w-[315px]"
                  >
                    <Iphone
                      videoSrc="/app/dfd-app-demo.mp4"
                      hideNotch
                      aria-label="Video dimostrativo App DFD Studio"
                      className="dark"
                      shadowClassName="shadow-[0_30px_60px_rgba(15,23,42,0.35)]"
                    />
                  </motion.div>

                  {/* Pop-up 1: Top-Left — Video delle esecuzioni */}
                  <motion.div
                    style={{ x: popupLeft1X, opacity: popupLeft1Opacity }}
                    className="pointer-events-none absolute -left-8 top-[16%] z-20 will-change-transform sm:-left-32 md:-left-44"
                  >
                    <div className="flex items-center gap-2.5 rounded-2xl border border-white/30 bg-white/95 px-3.5 py-2.5 text-left shadow-[0_18px_40px_-10px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-4 sm:py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF9CA] text-[#3C6328] sm:h-9 sm:w-9">
                        <PlayCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold text-[#111111] sm:text-xs">
                          Video delle esecuzioni
                        </p>
                        <p className="hidden text-[10px] text-neutral-500 sm:block">
                          Tecnica guidata in HD
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Pop-up 2: Top-Right — Piano alimentare */}
                  <motion.div
                    style={{ x: popupRight1X, opacity: popupRight1Opacity }}
                    className="pointer-events-none absolute -right-8 top-[28%] z-20 will-change-transform sm:-right-32 md:-right-44"
                  >
                    <div className="flex items-center gap-2.5 rounded-2xl border border-white/30 bg-white/95 px-3.5 py-2.5 text-left shadow-[0_18px_40px_-10px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-4 sm:py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF9CA] text-[#3C6328] sm:h-9 sm:w-9">
                        <Utensils className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold text-[#111111] sm:text-xs">
                          Piano alimentare
                        </p>
                        <p className="hidden text-[10px] text-neutral-500 sm:block">
                          Planner settimanale su misura
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Pop-up 3: Bottom-Left — Lista della spesa */}
                  <motion.div
                    style={{ x: popupLeft2X, opacity: popupLeft2Opacity }}
                    className="pointer-events-none absolute -left-8 bottom-[24%] z-20 will-change-transform sm:-left-32 md:-left-44"
                  >
                    <div className="flex items-center gap-2.5 rounded-2xl border border-white/30 bg-white/95 px-3.5 py-2.5 text-left shadow-[0_18px_40px_-10px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-4 sm:py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF9CA] text-[#3C6328] sm:h-9 sm:w-9">
                        <ShoppingBasket className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold text-[#111111] sm:text-xs">
                          Lista della spesa
                        </p>
                        <p className="hidden text-[10px] text-neutral-500 sm:block">
                          Generata automaticamente
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Pop-up 4: Bottom-Right — Progressione dei carichi */}
                  <motion.div
                    style={{ x: popupRight2X, opacity: popupRight2Opacity }}
                    className="pointer-events-none absolute -right-8 bottom-[12%] z-20 will-change-transform sm:-right-32 md:-right-44"
                  >
                    <div className="flex items-center gap-2.5 rounded-2xl border border-white/30 bg-white/95 px-3.5 py-2.5 text-left shadow-[0_18px_40px_-10px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-4 sm:py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EAF9CA] text-[#3C6328] sm:h-9 sm:w-9">
                        <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold text-[#111111] sm:text-xs">
                          Progressione dei carichi
                        </p>
                        <p className="hidden text-[10px] text-neutral-500 sm:block">
                          Storico completo ogni seduta
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Coherent App Highlights Strip */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="relative z-20 mb-6 mt-4 grid w-full max-w-4xl grid-cols-2 gap-2 rounded-[28px] bg-[#0F190C] p-2 shadow-2xl sm:grid-cols-4 md:mb-8"
            >
              {APP_HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, ease: EASE, delay: 0.08 * idx }}
                  className="rounded-2xl bg-white/[0.06] px-3 py-4 text-center"
                >
                  <p className="text-base font-bold text-[#B9FF4B] sm:text-lg">{item.title}</p>
                  <p className="mt-1 text-[11px] font-medium text-white/75">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      <DFDAppBento />

      {/* FINAL CTA */}
      <section className="px-3 pb-3 md:px-5 md:pb-5">
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: EASE }}
          className="relative mx-auto max-w-[1480px] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#171F14] to-[#2D4A1E] px-6 py-20 text-center md:rounded-[36px] md:py-28"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-[#B9FF4B]/20 blur-[110px]"
          />
          <div className="relative z-10 mx-auto max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
              className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl"
            >
              Pronto a entrare in DFD Studio?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
              className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/85 md:text-base"
            >
              Prenota una consulenza conoscitiva: strutturiamo il tuo programma e attiviamo subito il
              tuo profilo sull&apos;app DFD Studio.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
            >
              <Link
                href="/#contatti"
                className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#B9FF4B] px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#171F14] shadow-lg transition-transform hover:scale-[1.03] active:scale-95"
              >
                Prenota una consulenza
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
