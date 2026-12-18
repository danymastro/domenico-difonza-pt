"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Copy, Check, Download } from "lucide-react";

interface ResearchPaperProps {
  category: string;
  year: string;
  journal: string;
  volume?: string;
  doi: string;
  doiUrl?: string;
  title: string;
  abstract: string;
  authors: string;
  affiliation?: string;
  pubmedId?: string;
  citation?: string;
  pdfUrl?: string;
  downloadUrl?: string;
}

export function ResearchPaperCard({
  category,
  year,
  journal,
  volume,
  doi,
  doiUrl,
  title,
  abstract,
  authors,
  affiliation = "Dipartimento di Medicina e Scienze della Salute • Università del Molise",
  pubmedId,
  citation,
  pdfUrl,
  downloadUrl = "#",
}: ResearchPaperProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCitation = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const textToCopy = citation || `${authors} (${year}). ${title}. ${journal}${volume ? `, ${volume}` : ""}. https://doi.org/${doi.replace(/^doi:\s*/i, "")}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const directDoiLink = doiUrl || (doi.startsWith("http") ? doi : `https://doi.org/${doi.replace(/^doi:\s*/i, "")}`);

  return (
    <div className="group relative bg-[#FCFDFD] rounded-[28px] p-7 sm:p-8 border border-neutral-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_12px_24px_-8px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_14px_rgba(0,0,0,0.08),0_20px_32px_-8px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden">
      
      {/* Dog-ear folded corner at top-right (Physical Paper Effect) */}
      <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none">
        <div className="w-full h-full bg-neutral-100 border-b border-l border-neutral-300/80 rounded-bl-xl shadow-sm group-hover:w-9 group-hover:h-9 transition-all" />
      </div>

      {/* Top Academic Journal Header */}
      <div>
        <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-neutral-200/80 pr-6">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
              {category} {"//"} {year}
            </span>
            {pubmedId && (
              <span className="text-[10px] font-mono text-neutral-400 hidden sm:inline">
                PMID: {pubmedId}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold text-neutral-400 tracking-wide uppercase">
            Peer-Reviewed
          </span>
        </div>

        {/* Paper Title */}
        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-900 mb-3 leading-snug group-hover:text-emerald-800 transition-colors">
          <Link href={downloadUrl} className="hover:underline">
            {title}
          </Link>
        </h3>

        {/* Authors & Academic Affiliation */}
        <div className="mb-4">
          <div className="text-xs font-semibold text-neutral-800 tracking-tight leading-relaxed">
            {authors}
          </div>
          <div className="text-[11px] text-neutral-500 font-medium italic mt-0.5">
            {affiliation}
          </div>
        </div>

        {/* Abstract Box */}
        <div className="relative pl-3.5 border-l-2 border-emerald-600/50 bg-neutral-50/60 py-2.5 rounded-r-lg mb-6">
          <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-bold mb-1">
            ABSTRACT & EVIDENZA CLINICA
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed line-clamp-4">
            {abstract}
          </p>
        </div>
      </div>

      {/* Bottom Footer: DOI, Copy Citation & Action Buttons */}
      <div className="pt-4 border-t border-neutral-200/80 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[11px] font-bold text-neutral-900 tracking-tight">
              {journal} {volume ? `(${volume})` : ""}
            </span>
            <span className="text-[10px] font-mono text-neutral-400 truncate max-w-[200px]">
              DOI: {doi}
            </span>
          </div>

          {/* Copy Citation Button */}
          <button
            type="button"
            onClick={handleCopyCitation}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-500 hover:text-black bg-neutral-100 hover:bg-neutral-200 px-2.5 py-1 rounded-md transition-colors"
            title="Copia citazione formale APA"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Copiata</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Cita</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-neutral-100">
          <div className="flex items-center gap-2">
            {pdfUrl ? (
              <a
                href={pdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-emerald-500 hover:bg-emerald-400 px-2.5 py-1.5 rounded-full transition-all shadow-sm hover:scale-105"
                title="Scarica il PDF della pubblicazione"
              >
                <Download className="w-3 h-3" />
                <span>PDF</span>
              </a>
            ) : null}

            <a
              href={directDoiLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-600 hover:text-emerald-700 transition-colors"
            >
              <span>DOI</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <Link
            href={downloadUrl}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-neutral-900 hover:text-emerald-700 bg-neutral-100/90 hover:bg-neutral-200/80 px-3 py-1.5 rounded-full transition-all group-hover:scale-105"
          >
            <span>Dettaglio</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
