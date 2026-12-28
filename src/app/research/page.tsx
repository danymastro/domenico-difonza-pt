"use client";

import React, { useState, useEffect } from "react";
import { GraduationCap, Search } from "lucide-react";
import { ScientificResearch } from "@/lib/types";
import { ResearchBookshelf } from "@/components/ResearchBookshelf";
import { ResearchOrbitGraphic } from "@/components/ResearchOrbitGraphic";
import ConferencesSection from "@/components/ConferencesSection";
import { ResearchFolderShowcase } from "@/components/ResearchFolderShowcase";

export default function ResearchArchivePage() {
  const [researchList, setResearchList] = useState<ScientificResearch[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/research")
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setResearchList(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error fetching research:", err);
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredResearch = researchList.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.abstract.toLowerCase().includes(q) ||
      (item.journal && item.journal.toLowerCase().includes(q)) ||
      (item.authors && item.authors.toLowerCase().includes(q))
    );
  });

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FAFAFA] pt-28 pb-24">
      {/* Desktop-only top-right quarter-circle motion graphic with university/journal logos */}
      <ResearchOrbitGraphic />

      <div className="relative z-10 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Academic Credibility */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-800 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-200/60 font-sans">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            Attività Accademica &amp; Peer-Reviewed
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#111111] leading-tight mb-4 font-sans">
            Ricerche Scientifiche &amp; Pubblicazioni
          </h1>
          <p className="text-lg text-neutral-600 font-sans leading-relaxed">
            Archivio degli studi scientifici condotti dal Dott. Domenico Di Fonza con l&apos;Università degli Studi del Molise e in collaborazione con altri atenei italiani e internazionali.
          </p>
        </div>

        {/* Academic Stats Bento Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 border border-neutral-200/80 shadow-sm">
            <div className="text-3xl sm:text-4xl font-black text-[#111111] mb-1 font-mono">
              {researchList.length || 5}
            </div>
            <div className="text-xs font-bold text-neutral-500 uppercase tracking-wider font-sans">
              {researchList.length || 5} Articoli Scientifici
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 border border-neutral-200/80 shadow-sm">
            <div className="text-3xl sm:text-4xl font-black text-blue-600 mb-1 font-mono">
              Columbia
            </div>
            <div className="text-xs font-bold text-neutral-500 uppercase tracking-wider font-sans">
              International Visiting
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 border border-neutral-200/80 shadow-sm">
            <div className="text-3xl sm:text-4xl font-black text-emerald-600 mb-1 font-mono">
              Ricerca
            </div>
            <div className="text-xs font-bold text-neutral-500 uppercase tracking-wider font-sans">
              Scienze motorie e sportive
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 border border-neutral-200/80 shadow-sm">
            <div className="text-3xl sm:text-4xl font-black text-[#111111] mb-1 font-mono">
              UniMol
            </div>
            <div className="text-xs font-bold text-neutral-500 uppercase tracking-wider font-sans">
              Dottorato in Medicina Traslazionale
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center justify-end mb-8">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cerca articolo, DOI o autore..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-neutral-200/80 rounded-full text-xs font-medium text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-400 shadow-sm font-sans"
            />
          </div>
        </div>

        {/* Bookshelf Effect (replaces old grid) */}
        {loading ? (
          <div className="py-20 text-center text-neutral-400 font-medium font-sans">
            Caricamento pubblicazioni scientifiche...
          </div>
        ) : filteredResearch.length === 0 ? (
          <div className="bg-white rounded-[32px] p-12 text-center border border-neutral-200/80 shadow-sm my-8">
            <p className="text-neutral-500 font-medium font-sans">
              Nessuno studio trovato con i criteri di ricerca attuali.
            </p>
          </div>
        ) : (
          <ResearchBookshelf papers={filteredResearch} />
        )}
      </div>

      {/* Interactive iOS FolderFloat Component with up to 5 featured papers */}
      <section className="relative z-10 py-20 md:py-28 px-4 sm:px-6 max-w-[1480px] mx-auto border-t border-black/[0.06] mt-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider mb-2">
              Highlight
            </div>
            <h2 className="font-sans text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111]">
              Top 5 Pubblicazioni
            </h2>
          </div>
        </div>
        <ResearchFolderShowcase papers={researchList} />
      </section>

      {/* Embedded Portfolio Scientifico / Congressi & Conferenze */}
      <ConferencesSection />
    </div>
  );
}
