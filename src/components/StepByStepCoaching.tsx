"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PointerHighlight } from "@/components/ui/pointer-highlight";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Smartphone,
  X,
  Dumbbell,
  Utensils,
  Sparkles,
  CalendarCheck,
  MessageCircle,
} from "lucide-react";
import { BOOKING_URL } from "@/lib/constants";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface PackageCard {
  id: string;
  category: string;
  specialist: string;
  title: string;
  subtitle: string;
  src: string;
  imgPos: string;
  accentColor: string;
  accentBg: string;
  badgeBorder: string;
  whatsappUrl: string;
  content: React.ReactNode;
}

export function StepByStepCoaching() {
  const outerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedCard, setSelectedCard] = useState<PackageCard | null>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      const overflow = Math.max(0, Math.ceil(track.scrollWidth - viewport.clientWidth));
      setMaxTranslate(overflow);
    };

    const rafId = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    const t = setTimeout(measure, 300);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  // Keep any downstream ScrollTrigger measurements aligned after height updates
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [maxTranslate, selectedCard]);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.25,
  });

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  const handleSelectCard = (card: PackageCard) => {
    setSelectedCard(card);
  };

  useEffect(() => {
    if (selectedCard) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCard(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCard]);

  return (
    <>
      <div
        ref={outerRef}
        id="percorso"
        className="scroll-mt-16 relative z-10 bg-[#FAFAFA] border-b border-black/[0.06]"
        style={maxTranslate > 0 ? { height: `calc(100svh + ${maxTranslate}px)` } : undefined}
      >
        <section className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16 pb-3 sm:pt-[76px] sm:pb-6 md:pb-8">
          {/* 1. Header Centered */}
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 mb-3 sm:mb-5 md:mb-6">
            <h2 className="text-[1.72rem] leading-[1.12] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] font-sans mb-2 sm:mb-3">
              Un percorso dove ti seguiamo{" "}
              <PointerHighlight
                containerClassName="inline-block align-baseline mx-1 sm:mx-1.5 my-0.5 sm:my-1"
                rectangleClassName="border-2 border-emerald-500 bg-emerald-500/10 rounded-2xl"
                pointerClassName="text-emerald-600 h-5 w-5 sm:h-6 sm:w-6 fill-emerald-600 drop-shadow-md"
              >
                <span className="px-2 sm:px-3 py-0.5 sm:py-1 text-emerald-950 font-extrabold">
                  passo dopo passo
                </span>
              </PointerHighlight>{" "}
              verso il tuo obiettivo.
            </h2>

            <p className="text-[12.5px] sm:text-base md:text-lg text-neutral-600 font-normal leading-snug sm:leading-relaxed max-w-3xl mx-auto font-sans">
              Ogni percorso parte dalla persona, non dal programma. Lavoriamo su allenamento personalizzato,
              educazione alimentare, postura, prestazione e longevity:{" "}
              <strong className="text-neutral-900 font-semibold">
                disponibile online e in presenza presso lo studio di Campobasso.
              </strong>
            </p>
          </div>

          {/* 2. Horizontally-Scrolled Packages Track (driven by vertical scroll on mobile & desktop) */}
          <div className="w-full bg-[#FAFAFA]">
            <div ref={viewportRef} className="w-full overflow-hidden">
              <motion.div
                ref={trackRef}
                style={{ x: trackX, width: "max-content" }}
                className="flex items-stretch gap-4 sm:gap-6 px-4 sm:px-8 md:px-12 will-change-transform"
              >
                {packageCards.map((card) => {
                  const isSelected = selectedCard?.id === card.id;
                  return (
                  <div
                    key={card.id}
                    onClick={() => handleSelectCard(card)}
                    className={`group relative w-[76vw] max-w-[295px] sm:w-[350px] sm:max-w-none md:w-[380px] lg:w-[410px] h-[375px] sm:h-[430px] md:h-[465px] rounded-[28px] sm:rounded-[36px] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 select-none shrink-0 flex flex-col justify-between p-5 sm:p-7 bg-neutral-900 border ${
                      isSelected ? "border-emerald-400 ring-2 ring-emerald-400/50" : "border-black/10"
                    }`}
                  >
                    {/* Background Photo — eager/priority so images are always ready before reveal */}
                    <Image
                      src={card.src}
                      alt={card.title}
                      fill
                      priority
                      loading="eager"
                      sizes="(max-width: 768px) 340px, 440px"
                      className={`absolute inset-0 object-cover ${card.imgPos} group-hover:scale-105 transition-transform duration-700 brightness-[0.88]`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/15 z-10 pointer-events-none" />

                    {/* Top Badge */}
                    <div className="relative z-20 flex items-center justify-between gap-2">
                      <span
                        className={`inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md border ${card.accentBg} ${card.accentColor} ${card.badgeBorder}`}
                      >
                        {card.category}
                      </span>
                    </div>

                    {/* Card Bottom: Title, Subtitle & Interactive Prompt */}
                    <div className="relative z-20">
                      <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white/75 mb-1 sm:mb-1.5 font-sans">
                        {card.specialist}
                      </p>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-tight font-sans mb-1.5 sm:mb-2 drop-shadow-sm">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-200 line-clamp-3 leading-relaxed font-sans mb-3 sm:mb-4 font-normal">
                        {card.subtitle}
                      </p>

                      <div className="flex items-center justify-between pt-3 sm:pt-3.5 border-t border-white/15">
                        <span className="text-xs font-semibold text-white/90 group-hover:text-white transition-colors font-sans flex items-center gap-1.5">
                          <span>Scopri cosa include</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-black flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
                })}

                {/* Final Card: Dedicated App & Contact CTA */}
                <div className="relative w-[76vw] max-w-[295px] sm:w-[350px] sm:max-w-none md:w-[380px] lg:w-[410px] h-[375px] sm:h-[430px] md:h-[465px] rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-xl select-none shrink-0 flex flex-col justify-end p-5 sm:p-7 bg-gradient-to-br from-[#18181B] via-[#141414] to-black border border-white/10 text-white">
                  <div className="relative z-20">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 mb-3 sm:mb-5">
                      <Smartphone className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h3 className="text-xl sm:text-3xl font-extrabold text-white leading-tight font-sans mb-2 sm:mb-3">
                      Non sai quale percorso scegliere?
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans mb-4 sm:mb-6">
                      Scrivici per sapere qual è il percorso più adatto a te.
                    </p>
                    <div className="flex flex-wrap gap-2.5 sm:gap-3">
                      <a
                        href="https://wa.me/393279299744?text=Ciao%20DFD%20Studio%2C%20vorrei%20sapere%20qual%20%C3%A8%20il%20percorso%20pi%C3%B9%20adatto%20a%20me."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/25 hover:scale-105 active:scale-95"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Scrivici su WhatsApp</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <Link
                        href="/app"
                        className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-full bg-white/10 text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider hover:bg-white/20 transition-all border border-white/15"
                      >
                        <span>Scopri l&apos;App</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Progress Bar & Scroll Guide */}
            <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 mt-4 sm:mt-6 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
              <div className="w-full sm:w-80 h-1.5 bg-neutral-200/80 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-emerald-600 rounded-full origin-left"
                  style={{ scaleX: smoothProgress }}
                />
              </div>

              <div className="flex items-center gap-4 text-[11px] sm:text-xs font-mono text-neutral-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Scorri per scoprire i pacchetti</span>
                </span>
                <span className="hidden md:inline text-neutral-300">•</span>
                <span className="hidden md:inline">Tocca un pacchetto per i dettagli</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 3. Fullscreen Package Detail Modal (fixed, properly scrollable with Lenis) */}
      <AnimatePresence>
        {selectedCard && (
          <div
            data-lenis-prevent
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCard(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              data-lenis-prevent
              className="relative z-10 w-full max-w-3xl bg-white rounded-[32px] sm:rounded-[36px] shadow-2xl overflow-hidden border border-black/10 max-h-[90svh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="relative h-52 sm:h-64 w-full shrink-0 overflow-hidden">
                <Image
                  src={selectedCard.src}
                  alt={selectedCard.title}
                  fill
                  className={`object-cover ${selectedCard.imgPos}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="absolute top-5 right-5 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white backdrop-blur-md flex items-center justify-center transition-colors shadow-lg z-20 cursor-pointer"
                  aria-label="Chiudi dettaglio"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <span
                    className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md border mb-2 ${selectedCard.accentBg} ${selectedCard.accentColor} ${selectedCard.badgeBorder}`}
                  >
                    {selectedCard.specialist}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-sans">
                    {selectedCard.title}
                  </h3>
                </div>
              </div>

              {/* Modal Scrollable Body Content */}
              <div
                data-lenis-prevent
                onWheel={(e) => e.stopPropagation()}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y p-6 sm:p-8 font-sans space-y-6"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {selectedCard.content}

                <div className="pt-5 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-neutral-500 font-sans">
                    Disponibile sia online che in presenza presso lo studio di Campobasso.
                  </p>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/25"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Prenota il tuo percorso</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

const packageCards: PackageCard[] = [
  {
    id: "percorso-allenamento",
    category: "Solo Allenamento",
    specialist: "Domenico Di Fonza · Chinesiologo Clinico & PT",
    title: "Percorso di Allenamento",
    subtitle:
      "Programma di Personal Training personalizzato in 3 fasi, online o in studio a Campobasso, con app dedicata e supporto continuo.",
    src: "/studio/domenico-allenamento.jpg",
    imgPos: "object-[50%_20%]",
    accentColor: "text-emerald-200",
    accentBg: "bg-emerald-950/65",
    badgeBorder: "border-emerald-400/35",
    whatsappUrl:
      "https://wa.me/393279299744?text=Ciao%20Domenico%2C%20vorrei%20informazioni%20sul%20%C2%ABPERCORSO%20DI%20ALLENAMENTO%C2%BB.",
    content: (
      <div className="space-y-6">
        <p className="text-neutral-700 text-sm sm:text-base leading-relaxed">
          Il percorso di Personal Training si articola in tre fasi ed è disponibile sia{" "}
          <strong>online</strong> che <strong>in presenza</strong> presso lo studio di Campobasso.
        </p>

        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200/80">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-extrabold">
                1
              </span>
              <h4 className="font-bold text-base text-[#111]">Raccolta delle informazioni</h4>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 mb-3 leading-relaxed">
              Per comprendere al meglio la tua condizione iniziale e definire un programma realmente personalizzato, compilerai un questionario completo che include:
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-700 list-disc pl-5">
              <li><strong>Anamnesi:</strong> abitudini, punto di vista e aspetti chiave per strutturare il programma.</li>
              <li><strong>Valutazione posturale:</strong> per individuare eventuali compensi e selezionare gli esercizi più adatti.</li>
              <li>Livello di attività fisica passato e attuale e note fisiologiche generali.</li>
              <li>Eventuali patologie o infortuni presenti o pregressi e definizione chiara degli obiettivi.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200/80">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-extrabold">
                2
              </span>
              <h4 className="font-bold text-base text-[#111]">Preparazione del programma di allenamento</h4>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 mb-3 leading-relaxed">
              Scheda personalizzata strutturata su misura con supporto tramite app dedicata dove troverai:
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-700 list-disc pl-5">
              <li>Video dimostrativi e spiegazioni chiare per ogni esercizio.</li>
              <li>Timer integrati, storico dei pesi e dei progressi.</li>
              <li>Report e funzionalità utili per tenere tutto sotto controllo anche a distanza.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200/80">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-extrabold">
                3
              </span>
              <h4 className="font-bold text-base text-[#111]">Consulenza Fitness (online o in studio)</h4>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Disponibilità via WhatsApp o telefono per ogni dubbio, <strong>controlli periodici ogni 4–6 settimane</strong> per aggiornare la programmazione e <strong>check settimanali</strong> su peso, sensazioni e andamento degli allenamenti. In presenza è inclusa la valutazione della composizione corporea.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200/80">
          <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm mb-3">
            <Dumbbell className="w-4 h-4 text-emerald-700" />
            <span>Cosa include il percorso</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-emerald-950">
            {[
              "Piano di allenamento personalizzato",
              "Supporto continuo su WhatsApp",
              "Aggiornamento del programma ogni 4–5 settimane",
              "Elenco integratori consigliati (su richiesta)",
              "Valutazione della composizione corporea (in studio a Campobasso)",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "percorso-dieta-allenamento",
    category: "Dieta + Allenamento",
    specialist: "Domenico Di Fonza & Luana D'Aversa",
    title: "Percorso Dieta e Allenamento",
    subtitle:
      "L'approccio integrato completo: Personal Training con Domenico e Piano Alimentare personalizzato con la Dietista Luana D'Aversa.",
    src: "/studio/domenico-luana.jpg",
    imgPos: "object-[50%_18%]",
    accentColor: "text-amber-200",
    accentBg: "bg-amber-950/65",
    badgeBorder: "border-amber-400/35",
    whatsappUrl:
      "https://wa.me/393279299744?text=Ciao%20Domenico%2C%20vorrei%20informazioni%20sul%20%C2%ABPERCORSO%20DIETA%20E%20ALLENAMENTO%C2%BB.",
    content: (
      <div className="space-y-6">
        <p className="text-neutral-700 text-sm sm:text-base leading-relaxed">
          Il servizio completo di <strong>Personal Training + Programma Alimentare</strong> si sviluppa in tre fasi ed è disponibile sia <strong>online</strong> che <strong>in presenza</strong> presso lo studio di Campobasso.
        </p>

        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200/80">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-extrabold">
                1
              </span>
              <h4 className="font-bold text-base text-[#111]">Raccolta delle informazioni</h4>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 mb-3 leading-relaxed">
              Videochiamata conoscitiva o visita in studio a Campobasso per valutare in dettaglio:
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-700 list-disc pl-5">
              <li>Anamnesi generale, abitudini alimentari, preferenze e tempi per allenamento e pasti.</li>
              <li>Valutazione posturale, fisiologica e nutrizionale (anche in caso di allergie, intolleranze, diabete, PCOS).</li>
              <li>Livello di attività fisica, eventuali infortuni o patologie e definizione degli obiettivi.</li>
              <li>Foto aggiornate (scattate direttamente in studio per chi sceglie la modalità in presenza).</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200/80">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-extrabold">
                2
              </span>
              <h4 className="font-bold text-base text-[#111]">Programma di allenamento &amp; Piano alimentare</h4>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 list-disc pl-5">
              <li>
                <strong>Domenico Di Fonza (Personal Trainer):</strong> programma di allenamento personalizzato gestito su app dedicata con video dimostrativi, timer integrati, storico carichi e progressi.
              </li>
              <li>
                <strong>Luana D&apos;Aversa (Dietista):</strong> dieta personalizzata calibrata su gusti, obiettivi e stile di vita, completa di lista della spesa settimanale, ricette pratiche e planner settimanale.
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200/80">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-extrabold">
                3
              </span>
              <h4 className="font-bold text-base text-[#111]">Consulenza Fitness e Follow-Up</h4>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Incontro iniziale in cui Luana imposta il piano alimentare e Domenico illustra scheda e utilizzo dell&apos;app. Ad ogni controllo (<strong>ogni 4–6 settimane</strong>) entrambi i programmi vengono sempre aggiornati in base ai progressi, con <strong>check settimanali su WhatsApp</strong>.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200/80">
          <div className="flex items-center gap-2 text-amber-950 font-bold text-sm mb-3">
            <Sparkles className="w-4 h-4 text-amber-700" />
            <span>Cosa include il percorso</span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-amber-950">
            {[
              "Programma di allenamento e piano alimentare personalizzati",
              "Supporto completo su WhatsApp",
              "Aggiornamento dei programmi ogni 4–5 settimane",
              "Elenco integratori consigliati (se necessario)",
              "Valutazione della composizione corporea",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "percorso-alimentare",
    category: "Alimentazione",
    specialist: "Luana D'Aversa · Dietista",
    title: "Percorso Alimentare",
    subtitle:
      "Educazione alimentare e piano nutrizionale su misura senza grammature rigide, con planner settimanale, ricette e guida alla spesa.",
    src: "/studio/luana-alimentare.jpg",
    imgPos: "object-[50%_18%]",
    accentColor: "text-sky-200",
    accentBg: "bg-sky-950/65",
    badgeBorder: "border-sky-400/35",
    whatsappUrl:
      "https://wa.me/393384868110?text=Ciao%20Luana%2C%20vorrei%20informazioni%20sul%20%C2%ABPERCORSO%20ALIMENTARE%C2%BB.",
    content: (
      <div className="space-y-6">
        <p className="text-neutral-700 text-sm sm:text-base leading-relaxed">
          Il percorso alimentare con la Dietista <strong>Luana D&apos;Aversa</strong> si articola in tre fasi ed è disponibile sia <strong>online</strong> sia <strong>in presenza</strong> presso lo studio di Campobasso.
        </p>

        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200/80">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center text-xs font-extrabold">
                1
              </span>
              <h4 className="font-bold text-base text-[#111]">Raccolta delle informazioni &amp; Valutazione</h4>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-700 list-disc pl-5">
              <li><strong>Anamnesi:</strong> bisogni, abitudini alimentari, storico dietetico e rapporto con il cibo.</li>
              <li><strong>Valutazione clinica:</strong> quadro completo dello stato di salute ed eventuali condizioni cliniche rilevanti.</li>
              <li>Livello di attività fisica e definizione di obiettivi che vanno oltre la sola perdita di peso.</li>
              <li>Valutazione fisica: peso (se necessario), circonferenze e valutazione della composizione corporea (in presenza).</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200/80">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center text-xs font-extrabold">
                2
              </span>
              <h4 className="font-bold text-base text-[#111]">Preparazione del piano alimentare</h4>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 mb-3 leading-relaxed">
              Un piano realmente sostenibile, personalizzato anche nella forma senza l&apos;obbligo di grammature rigide o giornate standard:
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-700 list-disc pl-5">
              <li>Planner settimanale con schema giornaliero e numero di pasti concordati.</li>
              <li>Idee di ricette e consigli pratici per la preparazione dei pasti.</li>
              <li>Lista della spesa e guida all&apos;acquisto con immagini e suggerimenti per la scelta dei prodotti.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F9FA] border border-neutral-200/80">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center text-xs font-extrabold">
                3
              </span>
              <h4 className="font-bold text-base text-[#111]">Supporto continuo &amp; Controlli</h4>
            </div>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Disponibilità via WhatsApp o telefono in orario lavorativo per chiarire ogni dubbio, controlli periodici in studio o online con cadenza concordata e accompagnamento costante basato su piccoli miglioramenti quotidiani.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200/80 flex items-start gap-3">
          <Utensils className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-sky-950 leading-relaxed">
            <strong>Approccio sostenibile:</strong> costruiamo abitudini alimentari durature, adatte alla tua routine quotidiana, senza rinunce estreme.
          </p>
        </div>
      </div>
    ),
  },
];
