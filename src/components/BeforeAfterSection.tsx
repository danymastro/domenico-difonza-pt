"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PhysicalTransformation } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function BeforeAfterSection({ cases }: { cases: PhysicalTransformation[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!cases.length) return null;

  const scrollByCard = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 520);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="risultati"
      className="relative z-20 scroll-mt-20 border-t border-black/[0.06] bg-white px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Risultati clienti
            </div>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
              Prima e dopo
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Risultato precedente"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 shadow-xs transition-all hover:bg-neutral-100 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Risultato successivo"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-[#111111] text-white shadow-xs transition-all hover:bg-neutral-800 active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Horizontal Carousel of Side-by-Side Before/After Rectangles */}
        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {cases.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: EASE, delay: Math.min(idx * 0.08, 0.32) }}
              className="w-[88vw] max-w-[460px] shrink-0 snap-start overflow-hidden rounded-[26px] border border-black/[0.06] bg-neutral-100 shadow-sm sm:w-[440px]"
            >
              <div className="grid grid-cols-2 gap-[2px] bg-white">
                <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.beforeImg}
                    alt={`Trasformazione ${idx + 1} - Prima`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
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
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-emerald-600/90 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    Dopo
                  </span>
                </div>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
