import React from "react";
import { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import BioAcademicSection from "@/components/BioAcademicSection";
import { getAcademicBio, getBioProfile } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Bio & Titoli Accademici | Dott. Domenico Di Fonza",
  description:
    "Dott. Domenico Di Fonza — Kinesiologo Clinico, Dottorando di Ricerca in Medicina Traslazionale e Clinica e Personal Trainer.",
};

export default async function BioPage() {
  const [bioProfile, timeline] = await Promise.all([
    getBioProfile(),
    getAcademicBio(),
  ]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAFAFA] pt-20 pb-12">
      {/* Bio Hero Introduction — Clean & Direct to Timeline */}
      <section className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-14 items-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200/70 font-sans">
              <GraduationCap className="w-4 h-4 text-emerald-700" />
              Biografia &amp; Profilo Accademico
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#111111] leading-tight mb-4 font-sans">
              {bioProfile.headline}
            </h1>
            <p className="text-lg sm:text-2xl text-neutral-700 font-medium font-sans leading-relaxed">
              {bioProfile.shortBio}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none aspect-[4/5] overflow-hidden rounded-[32px] md:rounded-[44px] shadow-2xl shadow-black/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/studio/team.jpg"
              alt="Domenico Di Fonza e Luana D'Aversa nello studio DFD Studio a Campobasso"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Main Academic Section: Sticky Horizontal Timeline */}
      <BioAcademicSection items={timeline} />
    </div>
  );
}
