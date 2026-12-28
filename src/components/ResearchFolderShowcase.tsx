"use client";

import React from "react";
import FolderFloat from "@/components/FolderFloat";
import type { ScientificResearch } from "@/lib/types";

interface ResearchFolderShowcaseProps {
  papers?: ScientificResearch[];
  title?: string;
  subtitle?: string;
  className?: string;
  hideHeader?: boolean;
}

const FALLBACK_ITEMS = [
  {
    label: "Confronto EMG Esercizio Plank (2026)",
    tag: "Core Stability // 2026",
    journal: "J. Electromyogr. Kinesiol.",
    value: "/research/plank-exercise-electromyographic-comparison-trained-untrained",
  },
  {
    label: "Attivazione sEMG Lat Pulldown & Prese (2025)",
    tag: "sEMG Latissimus // 2025",
    journal: "J. Funct. Morphol. Kinesiol.",
    value: "/research/semg-lat-pulldown-grip-variations-forearm-orientation",
  },
  {
    label: "Active Breaks & Performance Cognitiva (2025)",
    tag: "Neuro-Cognitive // 2025",
    journal: "J. Funct. Morphol. Kinesiol.",
    value: "/research/active-breaks-enhance-processing-speed-math-performance-children",
  },
  {
    label: "Effetti Acuti WB-EMS & Sovraccarichi (2023)",
    tag: "WB-EMS Training // 2023",
    journal: "J. Funct. Morphol. Kinesiol.",
    value: "/research/acute-effects-whole-body-ems-resistance-training-women",
  },
  {
    label: "Review Elettromiografica Gran Dorsale (2026)",
    tag: "Systematic Review // 2026",
    journal: "J. Funct. Morphol. Kinesiol.",
    value: "/research/electromyographic-analysis-latissimus-dorsi-resistance-training-review",
  },
];

export function ResearchFolderShowcase({
  papers,
  title = "Archivio Cartella Documenti",
  subtitle = "Passa sopra o tocca la cartella per consultare i paper scientifici. Clicca su uno studio per accedere ai dati e al testo integrale.",
  className = "",
  hideHeader = false,
}: ResearchFolderShowcaseProps = {}) {
  const handleSelect = (val: string) => {
    if (typeof window !== "undefined") {
      window.location.href = val;
    }
  };

  let folderItems = FALLBACK_ITEMS;
  if (papers && papers.length > 0) {
    const featured = papers.filter((p) => p.isFeatured);
    const chosen = (featured.length > 0 ? featured : papers).slice(0, 5);
    folderItems = chosen.map((p) => ({
      label: `${p.title} (${p.year ?? 2025})`,
      tag: `${p.category} // ${p.year ?? 2025}`,
      journal: p.journal || "J. Funct. Morphol. Kinesiol.",
      value: `/research/${p.slug}`,
    }));
  }

  return (
    <div
      className={`mb-14 p-8 sm:p-12 rounded-[36px] sm:rounded-[48px] bg-gradient-to-b from-[#F0F5FF] via-[#F8FAFF] to-white border border-blue-100/80 shadow-sm flex flex-col items-center justify-center text-center overflow-visible ${className}`}
    >
      {!hideHeader && (
        <>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mb-2 font-sans">
            {title}
          </h3>
          <p className="text-neutral-500 text-sm sm:text-base max-w-md mb-8 font-sans">
            {subtitle}
          </p>
        </>
      )}

      <div className="py-16 min-h-[380px] flex items-center justify-center relative z-20 overflow-visible w-full">
        <FolderFloat
          label="Research Papers"
          sublabel=""
          trigger="hover"
          physics={false}
          folderColor="#0A84FF"
          frontColor="#0071E3"
          paperColor="#FFFFFF"
          itemColor="#FFFFFF"
          itemTextColor="#111111"
          labelColor="#FFFFFF"
          width={260}
          height={175}
          radius={20}
          spread={320}
          lift={46}
          items={folderItems}
          onSelect={handleSelect}
        />
      </div>
    </div>
  );
}
