"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface GoogleReview {
  id: string;
  author: string;
  initials: string;
  when: string;
  text: string;
  reviewUrl: string;
}

const GOOGLE_PLACE_REVIEWS_URL =
  "https://www.google.com/maps/place//data=!4m4!3m3!1s0xa5f30c7d4de8eeed:0xb7586e01d8e50ce2!9m1!1b1?g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYBCAA";
const GOOGLE_WRITE_REVIEW_URL =
  "https://www.google.com/maps/place//data=!4m3!3m2!1s0xa5f30c7d4de8eeed:0xb7586e01d8e50ce2!12e1?g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYBCAA";

const REVIEWS: GoogleReview[] = [
  {
    id: "nicolas-mainieri",
    author: "Nicolas Mainieri",
    initials: "NM",
    when: "un mese fa",
    text: "Professionista che sa cosa sta facendo, grazie a lui ho ottenuto in 3 mesi risultati che con altri non ho ottenuto in 2 anni. Professionalità, serietà, puntualità. Solo punti di forza, 8 stelle.",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT21sSVZGQk5NM1pxVmpWeGNWQk1kbmt6U2pJNU0xRRAB!2m1!1s0xa5f30c7d4de8eeed:0xb7586e01d8e50ce2",
  },
  {
    id: "alessandro-prece",
    author: "Alessandro Prece",
    initials: "AP",
    when: "7 mesi fa",
    text: "Ho iniziato il mio percorso con Domenico un po' per caso perché cercavo una svolta nella mia alimentazione e allenamento, visto che sono sempre stato appassionato nel settore, ma mai completamente soddisfatto (viste le precedenti esperienze), ma devo dire che è stata una delle scelte migliori che potessi fare. Fin dal primo momento si è dimostrato estremamente professionale, disponibile e attento alle mie esigenze. Il piano di allenamento è stato costruito su misura per me e, cosa ancora più importante, è sempre stato seguito e adattato nel tempo in base ai miei progressi. Questo mi ha permesso di migliorare concretamente, senza stress. Si vede che c'è passione in quello che fa, oltre a una grande competenza. Consigliato a chiunque voglia ottenere risultati seri con una guida affidabile.",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2w5aE9WcGpZVGgwT0d3MVVIbG9jRll5TkdSSWNWRRAB!2m1!1s0xa5f30c7d4de8eeed:0xb7586e01d8e50ce2",
  },
  {
    id: "giuse",
    author: "Giusè",
    initials: "G",
    when: "9 mesi fa",
    text: "Mi sono affidato a questo servizio di personal training e coaching e posso dire con certezza che è stata una delle migliori decisioni che abbia preso per me stesso. Ho riscontrato grande professionalità, competenza e soprattutto un'attenzione autentica verso i miei obiettivi e le mie esigenze personali. Il percorso è stato costruito su misura per me, tenendo conto del mio livello di partenza, dei miei tempi e dei miei impegni. Ogni allenamento è sempre stato stimolante, mai monotono, e perfettamente bilanciato. Ho apprezzato moltissimo la capacità di spiegare ogni esercizio nel dettaglio e cura dei particolari. Consiglio vivamente.",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2xWellUQm9hVU5TZVd4bWNVNXBlRXBJUkc5NWRYYxAB!2m1!1s0xa5f30c7d4de8eeed:0xb7586e01d8e50ce2",
  },
  {
    id: "andrea-capozzi",
    author: "Andrea Capozzi",
    initials: "AC",
    when: "9 mesi fa",
    text: "Mi sono affidato a lui per un percorso di allenamento personalizzato e sono rimasto davvero soddisfatto. Le schede online sono chiare, ben strutturate e adattate perfettamente ai miei obiettivi e al mio livello di partenza. È un personal trainer preparato, attento e sempre disponibile al confronto. Non si limita a fornire un programma, ma segue il percorso con serietà e costanza. Consigliatissimo a chi cerca professionalità e risultati concreti.",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2w5QlgzaFROMDExY2tkQ0xVbFFlRnAzWkZaUmFYYxAB!2m1!1s0xa5f30c7d4de8eeed:0xb7586e01d8e50ce2",
  },
  {
    id: "lorenzo-cannizzo",
    author: "Lorenzo Cannizzo",
    initials: "LC",
    when: "9 mesi fa",
    text: "Ho ricevuto una consulenza davvero eccellente. Lo studio è stato accurato, personalizzato e basato sulle mie reali esigenze e obiettivi. Mi è stato spiegato tutto in modo chiaro e professionale, con attenzione sia alla tecnica che alla progressione nel tempo. Ho apprezzato soprattutto la disponibilità, la competenza e la cura nei dettagli: nulla è stato lasciato al caso. Mi sento molto più motivato e sicuro nel seguire il mio programma. Consiglio vivamente questo servizio a chiunque voglia allenarsi in modo serio, efficace e con un supporto qualificato.",
    reviewUrl:
      "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2pJdFlrUjBaa0ZPTUhZMFZVeFFaVXRHY1hKNmEwRRAB!2m1!1s0xa5f30c7d4de8eeed:0xb7586e01d8e50ce2",
  },
];

export default function GoogleReviewsSection() {
  const outerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [scrollDistance, setScrollDistance] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = scrollRef.current;
      if (!el) return;
      const maxLeft = Math.max(0, Math.ceil(el.scrollWidth - el.clientWidth));
      setScrollDistance(maxLeft);
    };

    const rafId = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (scrollRef.current) ro.observe(scrollRef.current);
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 300);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.25,
  });

  useMotionValueEvent(smoothProgress, "change", (p) => {
    setProgress(p);
    const el = scrollRef.current;
    if (!el || scrollDistance <= 0) return;
    el.scrollLeft = Math.round(p * scrollDistance);
  });

  const scrollByCard = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <div
      ref={outerRef}
      id="recensioni"
      className="relative z-20 scroll-mt-16 border-t border-black/[0.06] bg-[#F8F9FA]"
      style={scrollDistance > 0 ? { height: `calc(100svh + ${scrollDistance}px)` } : undefined}
    >
      <section className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden px-4 pt-16 pb-6 sm:px-6 sm:pt-[76px] sm:pb-8">
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Header Row with Google Rating Summary & Arrows */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-5 flex flex-col items-start justify-between gap-3 sm:mb-8 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 shadow-2xs sm:mb-3 sm:px-3.5 sm:py-1.5">
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="font-sans text-xs font-bold text-neutral-800">
                  Recensioni Google
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
                <h2 className="font-sans text-3xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
                  5,0
                </h2>
                <div className="flex items-center gap-1" aria-label="5 su 5 stelle">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-amber-400 text-amber-400 sm:h-6 sm:w-6"
                    />
                  ))}
                </div>
                <span className="font-sans text-xs font-semibold text-neutral-500 sm:text-base">
                  77 recensioni verificate su Google
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <a
                href={GOOGLE_PLACE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 font-sans text-[11px] font-bold text-neutral-900 transition-colors hover:bg-neutral-100 sm:px-5 sm:py-2.5 sm:text-xs"
              >
                <span>Leggi tutte su Google</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={GOOGLE_WRITE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-5 py-2.5 font-sans text-xs font-bold text-neutral-700 transition-colors hover:bg-neutral-100"
              >
                <span>Scrivi una recensione</span>
              </a>

              <div className="ml-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollByCard("prev")}
                  aria-label="Recensione precedente"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 shadow-xs transition-all hover:bg-neutral-100 active:scale-95 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard("next")}
                  aria-label="Recensione successiva"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-[#111111] text-white shadow-xs transition-all hover:bg-neutral-800 active:scale-95 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Horizontal Reviews Carousel (vertical-scroll auto-advance + manual swipe) */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-2 sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {REVIEWS.map((review) => {
              const isExpanded = !!expanded[review.id];
              const isLong = review.text.length > 220;

              return (
                <article
                  key={review.id}
                  className="flex w-[86vw] max-w-[380px] shrink-0 flex-col justify-between rounded-[24px] border border-black/[0.06] bg-white p-5 shadow-xs sm:w-[380px] sm:rounded-[26px] sm:p-7"
                >
                  <div>
                    {/* Author Header */}
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-200/70 bg-emerald-50 font-sans text-xs font-extrabold text-emerald-800">
                          {review.initials}
                        </div>
                        <div>
                          <p className="font-sans text-sm font-bold text-[#111111]">
                            {review.author}
                          </p>
                          <p className="font-sans text-[11px] text-neutral-400">
                            {review.when}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5" aria-label="5 stelle">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Review Body */}
                    <p
                      className={`font-sans text-sm leading-relaxed text-neutral-600 ${
                        !isExpanded && isLong ? "line-clamp-5" : ""
                      }`}
                    >
                      &ldquo;{review.text}&rdquo;
                    </p>

                    {isLong && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded((prev) => ({ ...prev, [review.id]: !prev[review.id] }))
                        }
                        className="mt-2 cursor-pointer font-sans text-xs font-bold text-emerald-700 hover:text-emerald-900"
                      >
                        {isExpanded ? "Mostra meno" : "Leggi tutto"}
                      </button>
                    )}
                  </div>

                  {/* Footer Link */}
                  <div className="mt-4 border-t border-neutral-100 pt-3.5 sm:mt-5 sm:pt-4">
                    <a
                      href={review.reviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-neutral-400 transition-colors hover:text-neutral-800"
                    >
                      <span>Vedi su Google Maps</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Scroll Progress & Hint */}
          {scrollDistance > 0 && (
            <div className="mt-4 flex flex-col items-center justify-between gap-2 sm:mt-6 sm:flex-row">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200/80 sm:w-72">
                <div
                  className="h-full origin-left rounded-full bg-emerald-600 transition-transform duration-75"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-neutral-500">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span>Scorri per leggere le recensioni · swipe libero</span>
              </span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
