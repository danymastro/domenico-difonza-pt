"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, Star } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import HeroAmbient from "@/components/HeroAmbient";

gsap.registerPlugin(ScrollTrigger);

const HERO_SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/domenico-di-fonza-47b70b373/",
    icon: (
      <svg className="h-4 w-4 fill-current sm:h-[18px] sm:w-[18px]" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/domenico_difonza/",
    icon: <InstagramIcon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/domenico.fonza/?locale=it_IT",
    icon: (
      <svg className="h-4 w-4 fill-current sm:h-[18px] sm:w-[18px]" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    name: "ResearchGate",
    href: "https://www.researchgate.net/profile/Domenico-Di-Fonza",
    icon: (
      <span className="font-serif text-[13px] font-black leading-none tracking-tight sm:text-sm" aria-hidden="true">
        R<sup className="text-[8px] font-bold">G</sup>
      </span>
    ),
  },
];

export default function AnimatedHero({ researchCount = 5 }: { researchCount?: number }) {
  const containerRef = useRef<HTMLElement>(null);
  const [clientCount, setClientCount] = useState(350);
  const [reviewsCount, setReviewsCount] = useState(77);
  const reduceMotion = useReducedMotion();

  // Lightweight pointer parallax on desktop for subtle depth
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 70, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 70, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  // Gentle scroll parallax in normal document flow (hero scrolls away naturally,
  // next section does NOT overlap it).
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.to(".hero-scroll-cue", { opacity: 0, duration: 0.18 }, 0)
        .to(".hero-card-shell", { scale: 0.94, yPercent: 3, borderRadius: 44, duration: 1 }, 0)
        .to(".hero-headline-drift", { x: (i: number) => (i === 0 ? -28 : 28), duration: 1 }, 0)
        .to(".hero-copy", { y: -36, opacity: 0.16, duration: 0.85 }, 0)
        .to(".hero-charts", { y: -28, opacity: 0.25, duration: 0.9 }, 0)
        .to('.hero-float-card[data-side="left"]', { x: -72, opacity: 0.15, duration: 0.85 }, 0)
        .to('.hero-float-card[data-side="right"]', { x: 72, opacity: 0.15, duration: 0.85 }, 0)
        .to(".hero-rings", { scale: 1.12, opacity: 0.15, duration: 1 }, 0)
        .to(".hero-stats-exit", { y: 18, opacity: 0.4, duration: 0.85 }, 0);
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-headline-line",
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power4.out",
        },
        0.12
      )
        .fromTo(
          ".hero-accent-bar",
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.75, ease: "power3.out" },
          0.34
        )
        .fromTo(
          ".hero-subtitle-text",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.36
        )
        .fromTo(
          ".hero-cta-btn",
          { opacity: 0, y: 14, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "back.out(1.3)",
          },
          0.46
        )
        .fromTo(
          ".hero-social-btn",
          { opacity: 0, y: 12, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: "back.out(1.4)",
          },
          0.56
        )
        .fromTo(
          ".hero-stats-bar",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65 },
          0.6
        )
        .fromTo(
          ".hero-float-enter",
          { opacity: 0, y: 26, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.1, ease: "power3.out" },
          0.62
        )
        .fromTo(
          ".hero-stat-item",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, ease: "power2.out" },
          0.68
        );

      // Smooth metric counters (350 persone, 77 recensioni)
      const counts = { clients: 0, reviews: 0 };
      gsap.to(counts, {
        clients: 350,
        reviews: 77,
        duration: 1.6,
        delay: 0.65,
        ease: "power2.out",
        onUpdate: () => {
          setClientCount(Math.floor(counts.clients));
          setReviewsCount(Math.floor(counts.reviews));
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const studioStats = [
    { prefix: "+", value: `${clientCount}`, label: "Persone seguite", href: undefined },
    {
      prefix: "",
      value: "5,0",
      label: `${reviewsCount} recensioni Google`,
      href: "#recensioni",
      star: true,
    },
    {
      prefix: "",
      value: String(researchCount),
      label: "Pubblicazioni scientifiche",
      href: "/research",
    },
  ];

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-white px-2 pt-2 pb-4 sm:px-3 md:px-4"
    >
      <div
        className="hero-card-shell relative isolate mx-auto flex min-h-[calc(100svh-88px)] max-h-[940px] w-full origin-top flex-col justify-between overflow-hidden rounded-[24px] border border-neutral-200/80 bg-white shadow-sm will-change-transform sm:min-h-[calc(100svh-96px)]"
      >
        {/* Minimal ambient layer: dot grid, glow, rising background charts & cycling benefit cards */}
        <HeroAmbient pointerX={smoothPointerX} pointerY={smoothPointerY} />

        {/* Subtle Architectural Concentric Rings */}
        <div
          aria-hidden
          className="hero-rings pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
        >
          <motion.svg
            viewBox="0 0 900 900"
            className="h-[580px] w-[580px] opacity-55 sm:h-[820px] sm:w-[820px]"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="450"
              cy="450"
              r="250"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <circle
              cx="450"
              cy="450"
              r="345"
              fill="none"
              stroke="#EFEFEF"
              strokeWidth="1"
            />
            <circle cx="450" cy="105" r="4" fill="#10B981" fillOpacity="0.5" />
            <circle cx="795" cy="450" r="3" fill="#10B981" fillOpacity="0.4" />
            <circle cx="450" cy="795" r="4" fill="#10B981" fillOpacity="0.4" />
          </motion.svg>
        </div>

        {/* Single-Column Centered Content */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-between px-4 pt-10 pb-5 text-center sm:px-8 md:pt-16 md:pb-8">
          {/* Center Copy, CTAs & Social Icons */}
          <div
            className="hero-copy my-auto flex max-w-3xl flex-col items-center py-4 will-change-transform sm:py-6"
          >
            {/* Strict visual hierarchy across mobile & desktop: Large Title > Smaller Subtitle > Compact Buttons */}
            <h1 className="font-sans text-[2.45rem] font-extrabold leading-[1.03] tracking-tight text-[#111111] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-headline-drift block will-change-transform">
                  <span className="hero-headline-line block will-change-transform">
                    Dove i tuoi risultati
                  </span>
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-headline-drift block will-change-transform">
                  <span className="hero-headline-line block will-change-transform">
                    prendono forma.
                  </span>
                </span>
              </span>
            </h1>

            {/* Animated emerald accent hairline */}
            <div className="hero-accent-bar mt-3.5 h-[3px] w-16 origin-center rounded-full bg-emerald-600/80 sm:mt-5 sm:w-20" />

            <p className="hero-subtitle-text mt-3.5 max-w-[300px] font-sans text-[13px] font-medium leading-relaxed text-neutral-600 sm:mt-5 sm:max-w-xl sm:text-lg md:text-xl">
              Un percorso dove ti seguiamo passo dopo passo verso il tuo obiettivo.
              Allenamento personalizzato, educazione alimentare e metodo scientifico.
            </p>

            {/* Primary & Secondary CTAs — clear hierarchy so the primary action dominates */}
            <div className="mt-5 flex flex-row flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3.5">
              <Link
                href="#contatti"
                className="hero-cta-btn group inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111111] px-5 py-3 font-sans text-xs font-bold text-white shadow-[0_14px_32px_-10px_rgba(17,17,17,0.35)] transition-all hover:scale-[1.02] hover:bg-emerald-700 hover:shadow-[0_18px_36px_-10px_rgba(5,150,105,0.45)] active:scale-[0.98] sm:gap-2 sm:px-8 sm:py-4 sm:text-[15px]"
              >
                <span>Prenota una consulenza</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
              </Link>

              <Link
                href="#percorso"
                className="hero-cta-btn inline-flex items-center justify-center rounded-full border border-neutral-200/90 bg-white/85 px-5 py-3 font-sans text-xs font-semibold text-neutral-700 backdrop-blur-sm transition-all hover:border-neutral-400 hover:bg-neutral-50 hover:text-[#111111] sm:px-7 sm:py-4 sm:text-[15px]"
              >
                Scopri i pacchetti
              </Link>
            </div>

            {/* 4 Quiet Circular Social Icons */}
            <div className="mt-4 flex items-center justify-center gap-2 sm:mt-6 sm:gap-2.5">
              {HERO_SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="hero-social-btn flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200/60 bg-white/60 text-neutral-400 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-emerald-600/30 hover:bg-emerald-50 hover:text-emerald-700 sm:h-9 sm:w-9"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Group: Subtle Scroll Cue + Horizontal 3-Card Stats Strip (mobile & desktop) */}
          <div className="flex w-full flex-col items-center">
            <motion.a
              href="#percorso"
              aria-label="Scorri verso i pacchetti"
              className="hero-scroll-cue mb-3 inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400 transition-colors hover:text-[#111111] sm:mb-4 sm:text-[11px]"
            >
              <span>Scorri</span>
              <motion.span
                animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </motion.span>
            </motion.a>

            <div className="hero-stats-exit flex w-full justify-center will-change-transform">
              <div
                className="hero-stats-bar relative z-20 grid w-full max-w-3xl grid-cols-3 gap-1.5 rounded-[20px] border border-neutral-200/80 bg-[#FAFAFA]/95 p-1.5 shadow-sm backdrop-blur-md will-change-transform sm:gap-2 sm:rounded-[24px] sm:p-2"
              >
                {studioStats.map((s) => {
                  const cardContent = (
                    <>
                      <p className="flex items-center justify-center gap-0.5 font-sans text-lg font-extrabold tracking-tight text-[#111111] tabular-nums sm:gap-1 sm:text-2xl md:text-3xl">
                        {s.prefix && <span className="text-emerald-700">{s.prefix}</span>}
                        <span>{s.value}</span>
                        {s.star && (
                          <Star className="ml-0.5 h-3.5 w-3.5 fill-amber-400 text-amber-400 sm:h-4 sm:w-4 md:h-5 md:w-5" />
                        )}
                      </p>
                      <p className="mt-0.5 font-sans text-[9.5px] font-semibold leading-tight text-neutral-500 sm:mt-1 sm:text-xs">
                        {s.label}
                      </p>
                    </>
                  );

                  return (
                    <div
                      key={s.label}
                      className="hero-stat-item rounded-[14px] border border-neutral-100 bg-white px-2 py-2.5 text-center transition-colors hover:bg-neutral-50 sm:rounded-[16px] sm:px-4 sm:py-3.5"
                    >
                      {s.href ? (
                        <Link href={s.href} className="block">
                          {cardContent}
                        </Link>
                      ) : (
                        cardContent
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
