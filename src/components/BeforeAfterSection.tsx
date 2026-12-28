"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PhysicalTransformation } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function BeforeAfterSection({ cases }: { cases: PhysicalTransformation[] }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = scrollRef.current;
      if (!el) return;
      const maxLeft = Math.max(0, Math.ceil(el.scrollWidth - el.clientWidth));
      setScrollDistance(maxLeft);
    };

    const rafId = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (scrollRef.current) ro.observe(scrollRef.current);
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 300);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [cases.length]);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.25,
  });

  useMotionValueEvent(smoothProgress, "change", (p) => {
    setProgress(p);
    const el = scrollRef.current;
    if (!el || scrollDistance <= 0) return;
    el.scrollLeft = Math.round(p * scrollDistance);
  });

  if (!cases.length) return null;

  const scrollByCard = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 480);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={outerRef}
      id="risultati"
      className="relative z-20 scroll-mt-16 border-t border-black/[0.06] bg-white"
      style={scrollDistance > 0 ? { height: `calc(100svh + ${scrollDistance}px)` } : undefined}
    >
      <section className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden px-4 pt-16 pb-6 sm:px-6 sm:pt-[76px] sm:pb-8">
        <div className="mx-auto w-full max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-5 flex flex-row items-end justify-between gap-4 sm:mb-8"
          >
            <div>
              <div className="mb-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-neutral-400 sm:mb-2.5 sm:text-xs">
                Risultati clienti
              </div>
              <h2 className="font-sans text-3xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
                Prima e dopo
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                aria-label="Risultato precedente"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 shadow-xs transition-all hover:bg-neutral-100 active:scale-95 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                aria-label="Risultato successivo"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-[#111111] text-white shadow-xs transition-all hover:bg-neutral-800 active:scale-95 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>

          {/* Horizontal Carousel: supports BOTH vertical-scroll auto-advance AND manual swipe */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-2 sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {cases.map((item, idx) => (
              <figure
                key={item.id}
                className="w-[86vw] max-w-[420px] shrink-0 overflow-hidden rounded-[24px] border border-black/[0.06] bg-neutral-100 shadow-sm sm:w-[440px] sm:rounded-[26px]"
              >
                <div className="grid grid-cols-2 gap-[2px] bg-white">
                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.beforeImg}
                      alt={`Trasformazione ${idx + 1} - Prima`}
                      loading="eager"
                      className="h-full w-full object-cover"
                      style={{
                        objectPosition: `${item.beforePosX ?? 50}% ${item.beforePosY ?? 50}%`,
                        transform: `scale(${item.beforeZoom ?? 1})`,
                        transformOrigin: `${item.beforePosX ?? 50}% ${item.beforePosY ?? 50}%`,
                      }}
                    />
                    <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Prima
                    </span>
                  </div>

                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.afterImg}
                      alt={`Trasformazione ${idx + 1} - Dopo`}
                      loading="eager"
                      className="h-full w-full object-cover"
                      style={{
                        objectPosition: `${item.afterPosX ?? 50}% ${item.afterPosY ?? 50}%`,
                        transform: `scale(${item.afterZoom ?? 1})`,
                        transformOrigin: `${item.afterPosX ?? 50}% ${item.afterPosY ?? 50}%`,
                      }}
                    />
                    <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-emerald-600/90 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Dopo
                    </span>
                  </div>
                </div>
              </figure>
            ))}
          </div>

          {/* Scroll Progress & Hint */}
          {scrollDistance > 0 && (
            <div className="mt-4 flex flex-col items-center justify-between gap-2 sm:mt-6 sm:flex-row">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200/80 sm:w-72">
                <div
                  className="h-full origin-left rounded-full bg-emerald-600 transition-transform duration-75"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-neutral-500">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span>Scorri per vedere i risultati · swipe libero</span>
              </span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
