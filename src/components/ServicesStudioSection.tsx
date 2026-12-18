"use client";

import React from "react";
import Link from "next/link";
import { Activity, Flame, Smartphone, ArrowUpRight, CheckCircle2, ShieldCheck, MapPin, Sparkles } from "lucide-react";
import GSAPReveal from "@/components/GSAPReveal";
import { professionalServicesData } from "@/lib/seed-data";

export default function ServicesStudioSection() {
  const iconsMap: Record<string, React.ElementType> = {
    Activity,
    Flame,
    Smartphone,
  };

  return (
    <section id="servizi" className="py-20 md:py-28 px-4 sm:px-6 max-w-[1480px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-20 gap-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200/60 font-sans">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Studio & Attività Professionale
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900 leading-[1.15]">
            Consulenze e Percorsi su Misura in Studio e Online
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-600 font-sans leading-relaxed">
            Dott. Domenico Di Fonza • Chinesiologo professionista (P.IVA 03239490646). Servizi dedicati a chi cerca un percorso strutturato per la trasformazione fisica, la performance e la prevenzione articolare.
          </p>
        </div>

        <div className="shrink-0">
          <Link
            href="#contatti"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#111111] text-white font-bold text-xs sm:text-sm hover:bg-neutral-800 transition-all shadow-md group font-sans"
          >
            <span>Prenota Prima Valutazione</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {professionalServicesData.map((service, index) => {
          const Icon = iconsMap[service.iconName] || Activity;
          const isStudio = index === 0;

          return (
            <GSAPReveal key={service.id} delay={0.1 * (index + 1)} className="h-full">
              <div className={`rounded-[36px] p-8 sm:p-9 flex flex-col justify-between h-full border transition-all duration-300 ${
                isStudio 
                  ? "bg-white border-neutral-200/90 shadow-lg shadow-black/[0.03] hover:shadow-xl ring-1 ring-emerald-500/20" 
                  : "bg-white border-neutral-200/80 shadow-sm hover:shadow-md"
              }`}>
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200">
                      {service.type}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900 mb-2 font-sans leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-emerald-800 mb-5 font-sans leading-snug">
                    {service.subtitle}
                  </p>

                  <p className="text-sm text-neutral-600 font-sans leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3 pt-5 border-t border-neutral-100 mb-8">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 font-sans">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-5 border-t border-neutral-100">
                  <Link
                    href="#contatti"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-neutral-50 hover:bg-neutral-900 text-neutral-900 hover:text-white font-bold text-xs uppercase tracking-wider transition-all font-sans group"
                  >
                    <span>Richiedi Informazioni</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </GSAPReveal>
          );
        })}
      </div>

      {/* Trust & Location Banner */}
      <div className="mt-10 p-6 sm:p-8 rounded-[32px] bg-[#F8F9FA] border border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-left">
          <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center text-emerald-600 shrink-0 shadow-xs">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <div className="text-sm font-bold text-neutral-900 font-sans">
              Studio Privato DFD • Campobasso (CB)
            </div>
            <div className="text-xs text-neutral-500 font-sans">
              Ricevimento e sedute di persona esclusivamente su appuntamento • Possibilità di percorsi 100% online
            </div>
          </div>
        </div>

        <div className="text-xs font-mono font-medium text-neutral-500">
          Partita IVA: 03239490646 • Chinesiologo
        </div>
      </div>
    </section>
  );
}
