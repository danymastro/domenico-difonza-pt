"use client";

import React from "react";
import { GraduationCap } from "lucide-react";

export function UniversityBanner() {
  const partners = [
    {
      name: "Columbia University in the City of New York",
      logoUrl: "/logos/columbia.svg",
      className: "h-7 sm:h-9 max-w-[180px] sm:max-w-[210px]",
    },
    {
      name: "Università degli Studi del Molise",
      logoUrl: "/logos/unimol.svg",
      className: "h-9 sm:h-11 w-auto",
    },
    {
      name: "European College of Sport Science (ECSS)",
      logoUrl: "/logos/ecss.svg",
      className: "h-8 sm:h-10 w-auto",
    },
    {
      name: "Società Italiana delle Scienze Motorie e Sportive (SISMES)",
      logoUrl: "/logos/sismes.png",
      className: "h-7 sm:h-9 max-w-[140px] sm:max-w-[160px]",
    },
    {
      name: "Ministero dell'Università e della Ricerca (MUR • PRO.BEN)",
      logoUrl: "/logos/mur.svg",
      className: "h-8 sm:h-10 max-w-[180px] sm:max-w-[220px]",
    },
    {
      name: "PubMed / National Library of Medicine",
      logoUrl: "/logos/pubmed.svg",
      className: "h-7 sm:h-9 max-w-[130px] sm:max-w-[150px]",
    },
  ];

  // Duplicate for seamless, smooth infinite marquee loop with translateX(-50%)
  const marqueeItems = [...partners, ...partners];

  return (
    <section id="universita" className="py-5 sm:py-6 bg-white border-b border-neutral-200/70 overflow-hidden relative">
      {/* Minimal Header text */}
      <div className="max-w-[1480px] mx-auto px-6 mb-3.5 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-100/90 text-neutral-600 text-[11px] font-bold uppercase tracking-wider font-sans border border-neutral-200/60">
          <GraduationCap className="w-3.5 h-3.5 text-neutral-800" />
          Riconoscimento & Partnership Accademiche
        </div>
      </div>

      {/* Infinite Scrolling Track with pure original logos (No cards, no text) */}
      <div className="relative w-full overflow-hidden mask-radial-edges">
        <div className="animate-marquee py-2 flex items-center">
          {marqueeItems.map((partner, index) => (
            <div
              key={index}
              className="shrink-0 mx-6 sm:mx-10 md:mx-14 flex items-center justify-center opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <img
                src={partner.logoUrl}
                alt={partner.name}
                title={partner.name}
                className={`${partner.className} object-contain`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
