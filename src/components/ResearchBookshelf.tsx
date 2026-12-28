"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, X } from "lucide-react";
import type { ScientificResearch } from "@/lib/types";
import { ResearchPaperCard } from "@/components/ResearchPaperCard";

const SPINE_PALETTE = [
  { bg: "from-[#0F3D33] to-[#06241E]", border: "border-emerald-300/25", accent: "bg-emerald-400", text: "text-white", sub: "text-emerald-200/80" },
  { bg: "from-[#172554] to-[#0B1536]", border: "border-blue-300/25", accent: "bg-sky-400", text: "text-white", sub: "text-blue-200/80" },
  { bg: "from-[#1F2937] to-[#111827]", border: "border-white/20", accent: "bg-emerald-300", text: "text-white", sub: "text-neutral-300" },
  { bg: "from-[#134E4A] to-[#082F2D]", border: "border-teal-300/25", accent: "bg-teal-300", text: "text-white", sub: "text-teal-200/80" },
  { bg: "from-[#312E81] to-[#1E1B4B]", border: "border-indigo-300/25", accent: "bg-indigo-300", text: "text-white", sub: "text-indigo-200/80" },
  { bg: "from-[#7C2D12] to-[#431407]", border: "border-amber-300/25", accent: "bg-amber-300", text: "text-white", sub: "text-amber-200/80" },
  { bg: "from-[#881337] to-[#4C0519]", border: "border-rose-300/25", accent: "bg-rose-300", text: "text-white", sub: "text-rose-200/80" },
  { bg: "from-[#334155] to-[#1E293B]", border: "border-slate-300/25", accent: "bg-slate-300", text: "text-white", sub: "text-slate-200/80" },
];

const CUSTOM_SPINES: Record<string, (typeof SPINE_PALETTE)[number]> = {
  emerald: SPINE_PALETTE[0],
  blue: SPINE_PALETTE[1],
  slate: SPINE_PALETTE[7],
  teal: SPINE_PALETTE[3],
  indigo: SPINE_PALETTE[4],
  amber: SPINE_PALETTE[5],
  rose: SPINE_PALETTE[6],
};

function getSpineStyle(paper: ScientificResearch, idx: number) {
  if (paper.color && CUSTOM_SPINES[paper.color]) return CUSTOM_SPINES[paper.color];
  return SPINE_PALETTE[idx % SPINE_PALETTE.length];
}

function getBookHeight(idx: number) {
  const heights = [360, 392, 348, 380, 368, 388, 354, 376];
  return heights[idx % heights.length];
}

function shortJournal(journal?: string) {
  if (!journal) return "JFMK";
  if (journal.toLowerCase().includes("electromyogr")) return "J. Electromyogr. Kinesiol.";
  if (journal.toLowerCase().includes("functional morphology")) return "JFMK";
  if (journal.length > 26) return `${journal.slice(0, 24)}…`;
  return journal;
}

export function ResearchBookshelf({ papers }: { papers: ScientificResearch[] }) {
  const router = useRouter();
  const [activeId, setActiveId] = useState<number | null>(papers[0]?.id ?? null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [tappedId, setTappedId] = useState<number | null>(null);

  const displayedId = hoveredId ?? activeId ?? papers[0]?.id ?? null;
  const activePaper = papers.find((p) => p.id === displayedId) ?? papers[0] ?? null;

  const handleSpineClick = (paper: ScientificResearch) => {
    // Su mobile/touch: 1° tocco apre anteprima, 2° tocco sullo stesso libro apre il paper
    const isTouchLike =
      typeof window !== "undefined" &&
      (window.matchMedia("(hover: none)").matches || window.innerWidth < 1024);

    if (isTouchLike) {
      if (tappedId === paper.id) {
        router.push(`/research/${paper.slug}`);
        return;
      }
      setTappedId(paper.id);
      setActiveId(paper.id);
      return;
    }

    // Su desktop: clic apre il paper (l'anteprima si apre già in hover)
    if (activeId === paper.id) {
      router.push(`/research/${paper.slug}`);
    } else {
      setActiveId(paper.id);
    }
  };

  return (
    <div
      className="mb-20 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_430px] xl:grid-cols-[minmax(0,1fr)_470px] lg:items-end"
      onMouseLeave={() => setHoveredId(null)}
    >
      {/* Left: Bookshelf with Standing Vertical Book Spines */}
      <div className="w-full">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500">
            <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
            <span>Libreria Pubblicazioni ({papers.length})</span>
          </div>
          <span className="hidden text-[11px] font-medium text-neutral-400 lg:inline">
            Passa il mouse su un dorso per estrarlo dallo scaffale
          </span>
          <span className="text-[11px] font-medium text-neutral-400 lg:hidden">
            1° tocco anteprima · 2° tocco apri
          </span>
        </div>

        {/* Scrollable shelf container on small viewports */}
        <div className="overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="relative min-w-max px-2 pt-10">
            <div className="flex items-end justify-start gap-2.5 sm:gap-3.5">
              {papers.map((paper, idx) => {
                const spine = getSpineStyle(paper, idx);
                const isSelected = displayedId === paper.id;
                const height = getBookHeight(idx);

                return (
                  <motion.button
                    key={paper.id}
                    type="button"
                    onMouseEnter={() => {
                      setHoveredId(paper.id);
                      setActiveId(paper.id);
                    }}
                    onFocus={() => {
                      setHoveredId(paper.id);
                      setActiveId(paper.id);
                    }}
                    onClick={() => handleSpineClick(paper)}
                    animate={{
                      y: isSelected ? -26 : 0,
                      scale: isSelected ? 1.03 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    style={{ height }}
                    aria-label={`${paper.title} (${paper.year ?? ""})`}
                    className={`group relative flex w-[56px] sm:w-[66px] shrink-0 cursor-pointer flex-col items-center justify-between overflow-hidden rounded-t-[10px] rounded-b-[4px] border bg-gradient-to-b ${spine.bg} ${spine.border} px-1.5 py-4 text-left shadow-[6px_10px_24px_-10px_rgba(15,23,42,0.55),inset_2px_0_4px_rgba(255,255,255,0.14),inset_-3px_0_8px_rgba(0,0,0,0.28)] focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                      isSelected ? "z-20 ring-2 ring-emerald-400/70" : "z-10 opacity-95 hover:opacity-100"
                    }`}
                  >
                    {/* Top bookbinder stripe */}
                    <span className={`h-1 w-7 rounded-full opacity-90 ${spine.accent}`} />

                    {/* Vertical Spine Text: Title + Journal (Safari-safe rotate(-90deg), no line-clamp + writing-mode bug) */}
                    <div className="relative my-3 flex w-full flex-1 items-center justify-center overflow-hidden">
                      <div className="flex w-[196px] sm:w-[224px] shrink-0 -rotate-90 flex-col items-center justify-center text-center leading-none">
                        <span
                          className={`block w-full truncate font-sans text-[11px] sm:text-xs font-bold leading-tight tracking-tight ${spine.text}`}
                        >
                          {paper.title}
                        </span>
                        <span
                          className={`mt-1 hidden w-full truncate font-mono text-[8.5px] font-medium tracking-wider uppercase sm:block ${spine.sub}`}
                        >
                          {shortJournal(paper.journal)}
                        </span>
                      </div>
                    </div>

                    {/* Year stamp at bottom of spine */}
                    <div className="flex flex-col items-center gap-1.5">
                      <span className={`h-px w-6 opacity-35 ${spine.accent}`} />
                      <span className={`font-mono text-[10px] font-extrabold tracking-tight ${spine.text}`}>
                        {paper.year || "2025"}
                      </span>
                    </div>

                    {/* Subtle vertical sheen on spine */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 left-1 w-[3px] bg-gradient-to-b from-white/25 via-white/5 to-transparent"
                    />
                  </motion.button>
                );
              })}

              {/* Small decorative bookend */}
              <div
                aria-hidden
                className="ml-1 hidden h-28 w-4 shrink-0 rounded-t-md bg-gradient-to-b from-neutral-300 to-neutral-400 shadow-inner sm:block"
              />
            </div>

            {/* 3D Architectural Wooden Shelf */}
            <div className="relative z-0 -mx-2 mt-0">
              {/* Shelf top lip */}
              <div className="h-3.5 w-full rounded-t-[4px] bg-gradient-to-b from-[#D6C3A5] via-[#BFA47F] to-[#9E805A] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]" />
              {/* Shelf front thickness */}
              <div className="h-5 w-full rounded-b-[10px] bg-gradient-to-b from-[#8A6D49] to-[#6B5233] shadow-[0_18px_28px_-10px_rgba(0,0,0,0.38)]" />
              {/* Subtle shelf shadow cast below */}
              <div className="mx-3 h-3 rounded-b-full bg-black/10 blur-md" />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Pulled-Out Book Preview Card */}
      <div className="relative w-full">
        <AnimatePresence mode="wait">
          {activePaper && (
            <motion.div
              key={activePaper.id}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {tappedId === activePaper.id && (
                <button
                  type="button"
                  onClick={() => {
                    setTappedId(null);
                  }}
                  aria-label="Chiudi selezione mobile"
                  className="mb-2 inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-semibold text-neutral-600 lg:hidden"
                >
                  <X className="h-3 w-3" />
                  <span>Tocca di nuovo il dorso per aprire</span>
                </button>
              )}
              <ResearchPaperCard
                category={activePaper.category}
                year={String(activePaper.year || 2025)}
                journal={activePaper.journal || "Journal of Functional Morphology and Kinesiology"}
                volume={activePaper.volume}
                doi={activePaper.doi || "doi: 10.3390/jfmk"}
                doiUrl={activePaper.doiUrl}
                pubmedId={activePaper.pmid}
                citation={activePaper.citation}
                title={activePaper.title}
                authors={activePaper.authors}
                affiliation="Dipartimento di Medicina e Scienze della Salute • Università del Molise"
                abstract={activePaper.abstract}
                pdfUrl={activePaper.pdfUrl}
                downloadUrl={`/research/${activePaper.slug}`}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
