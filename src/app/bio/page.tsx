import React from "react";
import { Metadata } from "next";
import { Award, BookOpen, Globe, GraduationCap, MapPin, Users } from "lucide-react";
import BioAcademicSection from "@/components/BioAcademicSection";
import { getAcademicBio, getBioProfile } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Bio & Titoli Accademici | Dott. Domenico Di Fonza",
  description:
    "Dott. Domenico Di Fonza — Kinesiologo Clinico, Dottorando di Ricerca in Medicina Traslazionale e Clinica e Personal Trainer.",
};

const PILLAR_STYLES = [
  { icon: GraduationCap, accent: "text-emerald-700 bg-emerald-50 border-emerald-200/70" },
  { icon: Globe, accent: "text-blue-700 bg-blue-50 border-blue-200/70" },
  { icon: BookOpen, accent: "text-neutral-800 bg-neutral-100 border-neutral-200/80" },
  { icon: Users, accent: "text-emerald-800 bg-emerald-50 border-emerald-200/70" },
];

export default async function BioPage() {
  const [bioProfile, timeline] = await Promise.all([
    getBioProfile(),
    getAcademicBio(),
  ]);

  const pillars = bioProfile.pillars ?? [];
  const logos = bioProfile.logos ?? [];
  const photoUrl = bioProfile.photoUrl || "/studio/hero.jpg";
  const badgeLabel = bioProfile.badgeLabel || "Biografia & Profilo Accademico";

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAFAFA] pt-20 pb-12">
      {/* Scenic Bio Hero Introduction (fully editable from /admin/bio) */}
      <section className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative overflow-hidden rounded-[36px] sm:rounded-[44px] border border-neutral-200/80 bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 shadow-sm">
          {/* Subtle architectural dot grid & ambient glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(#d4d4d4_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_70%_at_75%_40%,#000_15%,transparent_80%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-28 right-0 h-[360px] w-[360px] rounded-full bg-emerald-400/15 blur-[110px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-10 h-[280px] w-[280px] rounded-full bg-blue-500/10 blur-[100px]"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-14 items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-200/70 font-sans">
                <GraduationCap className="w-4 h-4 text-emerald-700" />
                {badgeLabel}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.06] mb-4 font-sans">
                {bioProfile.headline}
              </h1>
              <p className="text-base sm:text-xl text-neutral-600 font-medium font-sans leading-relaxed max-w-2xl">
                {bioProfile.shortBio}
              </p>

              {/* Scenic Credentials Bento Strip */}
              {pillars.length > 0 && (
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {pillars.map((item, idx) => {
                    const style = PILLAR_STYLES[idx % PILLAR_STYLES.length];
                    const Icon = style.icon;
                    return (
                      <div
                        key={`${item.label}-${idx}`}
                        className="rounded-2xl border border-neutral-200/80 bg-[#FAFAFA]/90 p-3.5 backdrop-blur-sm transition-transform hover:-translate-y-0.5"
                      >
                        <span
                          className={`mb-2 inline-flex h-8 w-8 items-center justify-center rounded-xl border ${style.accent}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          {item.label}
                        </p>
                        <p className="font-sans text-xs sm:text-sm font-extrabold text-[#111111]">
                          {item.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* University Logos Row */}
              {logos.length > 0 && (
                <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-neutral-100 pt-5 opacity-85">
                  {logos.map((logo, idx) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={`${logo.src}-${idx}`}
                      src={logo.src}
                      alt={logo.alt}
                      className="h-8 w-auto max-w-[160px] object-contain"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Framed Portrait with Floating Badge */}
            <div className="relative mx-auto w-full max-w-sm lg:max-w-[420px]">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[40px] bg-gradient-to-br from-emerald-500/20 via-transparent to-blue-500/20 blur-xl"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] md:rounded-[40px] border border-white shadow-2xl shadow-black/15 bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoUrl}
                  alt={bioProfile.headline}
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Campobasso &amp; Online</span>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-emerald-500/90 px-3 py-1.5 text-[11px] font-bold backdrop-blur-md">
                    <Award className="h-3.5 w-3.5" />
                    <span>Chinesiologo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Academic Section: Sticky Horizontal Timeline */}
      <BioAcademicSection items={timeline} />
    </div>
  );
}
