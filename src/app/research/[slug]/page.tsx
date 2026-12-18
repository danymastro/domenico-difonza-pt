import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Download, ExternalLink, FileText, GraduationCap, Microscope, Share2 } from "lucide-react";
import { getResearchBySlug, getResearchList } from "@/lib/store";
import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const paper = await getResearchBySlug(slug);
  if (!paper) {
    return { title: "Paper non trovato | DFD Studio" };
  }
  return {
    title: `${paper.title} | Ricerca Scientifica`,
    description: paper.abstract,
  };
}

export default async function ResearchPaperDetailPage({ params }: Props) {
  const { slug } = await params;
  const paper = await getResearchBySlug(slug);

  if (!paper) {
    notFound();
  }

  const directDoiLink = paper.doiUrl || (paper.doi?.startsWith("http") ? paper.doi : `https://doi.org/${paper.doi?.replace(/^doi:\s*/i, "")}`);
  const citationText = paper.citation || `${paper.authors} (${paper.year || 2025}). ${paper.title}. ${paper.journal}${paper.volume ? `, ${paper.volume}` : ""}. ${directDoiLink}`;

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <article className="max-w-4xl mx-auto">
        
        {/* Navigation */}
        <div className="mb-8">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-black transition-colors font-sans"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Torna a tutte le pubblicazioni scientifiche</span>
          </Link>
        </div>

        {/* Paper Sheet Container with authentic physical paper border and shadow */}
        <div className="relative bg-[#FCFDFD] rounded-[36px] p-6 sm:p-12 md:p-16 border border-neutral-200/90 shadow-[0_4px_24px_rgba(0,0,0,0.06)] overflow-hidden">
          
          {/* Physical Dog-ear Folded Corner at top-right */}
          <div className="absolute top-0 right-0 w-12 h-12 pointer-events-none">
            <div className="w-full h-full bg-neutral-100 border-b border-l border-neutral-300 rounded-bl-2xl shadow-sm" />
          </div>

          {/* Academic Header */}
          <div className="border-b-2 border-neutral-900 pb-6 mb-8 pr-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-neutral-500 mb-3">
              <span className="font-bold text-neutral-900 uppercase">
                {paper.journal || "JOURNAL OF FUNCTIONAL MORPHOLOGY AND KINESIOLOGY"}
              </span>
              <span>VOL. {paper.year || 2025} {paper.volume ? `// ${paper.volume}` : ""} // PEER-REVIEWED ARTICLE</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 leading-tight mb-4 font-sans">
              {paper.title}
            </h1>

            <div className="text-sm font-semibold text-neutral-800 mb-1 font-sans">
              {paper.authors}
            </div>
            <div className="text-xs text-neutral-500 italic font-sans">
              Dipartimento di Medicina e Scienze della Salute, Università degli Studi del Molise (Campobasso, IT)
            </div>

            <div className="mt-4 pt-4 border-t border-neutral-200 flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-600">
              <span>DOI: {paper.doi}</span>
              <span>•</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                OPEN ACCESS
              </span>
              {paper.pmid && (
                <>
                  <span>•</span>
                  <span>PMID: {paper.pmid}</span>
                </>
              )}
            </div>
          </div>

          {/* Abstract Section */}
          <div className="mb-10">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-400 mb-3">
              1. ABSTRACT & EVIDENZA
            </h2>
            <div className="pl-4 border-l-2 border-emerald-600 bg-neutral-50/60 p-4 rounded-r-xl">
              <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-sans">
                {paper.abstract}
              </p>
            </div>
          </div>

          {/* Key Findings Box */}
          {paper.keyFindings && (
            <div className="mb-10 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-6">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-900 font-bold mb-2">
                <Microscope className="w-4 h-4 text-emerald-700" />
                RISULTATI CHIAVE & APPLICAZIONE PRATICA
              </div>
              <p className="text-sm sm:text-base font-bold text-emerald-950 leading-relaxed font-sans">
                {paper.keyFindings}
              </p>
            </div>
          )}

          {/* Full Content / Methodology */}
          <div className="mb-12">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-400 mb-3">
              2. METODOLOGIA E RILEVANZA CLINICA
            </h2>
            <div className="text-sm sm:text-base text-neutral-700 leading-relaxed font-sans space-y-4 whitespace-pre-line">
              {paper.fullContent}
            </div>
          </div>

          {/* Citation Format Box */}
          <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200/80 mb-8">
            <div className="text-xs font-mono font-bold uppercase text-neutral-500 mb-2">
              COME CITARE QUESTO PAPER (APA 7th):
            </div>
            <div className="text-xs font-mono text-neutral-800 bg-white p-3.5 rounded-lg border border-neutral-200 select-all leading-relaxed break-all">
              {citationText}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-neutral-200">
            <div className="flex flex-wrap items-center gap-3">
              {paper.pdfUrl && (
                <a
                  href={paper.pdfUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md hover:scale-105 font-sans"
                >
                  <Download className="w-4 h-4" />
                  <span>Scarica PDF Ufficiale</span>
                </a>
              )}

              {directDoiLink && (
                <a
                  href={directDoiLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-colors shadow-sm font-sans"
                >
                  <span>Accedi alla Fonte (DOI)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <Link
              href="/#contatti"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-neutral-300 text-neutral-900 text-xs font-bold hover:bg-neutral-50 transition-colors font-sans"
            >
              <span>Richiedi Consulenza su Questo Protocollo</span>
            </Link>
          </div>

        </div>

      </article>
    </div>
  );
}
