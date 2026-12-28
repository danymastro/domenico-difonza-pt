"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CalendarCheck, Mail, MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon } from "./ui/icons";
import { BOOKING_URL } from "@/lib/constants";

export function Footer() {
  const pathname = usePathname();

  // Mostra il footer esclusivamente sulla Home
  if (pathname !== "/") return null;

  return (
    <footer id="contatti" className="scroll-mt-16 bg-[#FAFAFA] px-4 pt-4 pb-6 sm:px-6 md:pb-8">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-[#111111] text-white shadow-2xl shadow-black/15 sm:rounded-[40px] md:rounded-[48px]">
        {/* Subtle emerald ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-[300px] w-[620px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]"
        />

        {/* Top Contact & CTA Block (8pt grid) */}
        <div className="relative z-10 px-6 pt-12 pb-10 sm:px-10 md:px-14 md:pt-16 md:pb-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            {/* Left: Main Hook & Primary Emerald CTA */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-400">
                <MapPin className="h-3.5 w-3.5" />
                <span>Campobasso &amp; Online</span>
              </div>

              <h2 className="font-sans text-3xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl">
                Pronto a iniziare
                <br />
                il tuo percorso?
              </h2>

              <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-neutral-400 sm:text-base">
                Scrivici direttamente sul canale che preferisci: analizziamo i tuoi obiettivi e
                definiamo insieme la strada più adatta, in studio o online.
              </p>

              {/* Primary CTA (same emerald green as Header) + Secondary links */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/393279299744?text=Ciao%20DFD%20Studio%2C%20vorrei%20informazioni%20sui%20vostri%20percorsi."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-4 font-sans text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-all hover:scale-[1.02] hover:bg-emerald-400 active:scale-[0.98] sm:w-auto sm:text-base"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Scrivici su WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-sans text-sm font-bold text-[#111111] shadow-lg shadow-black/20 transition-all hover:scale-[1.02] hover:bg-neutral-100 active:scale-[0.98] sm:w-auto sm:text-base"
                >
                  <CalendarCheck className="h-4 w-4 text-emerald-700" />
                  <span>Prenota il tuo appuntamento</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="mailto:difonzad@gmail.com"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-4 font-sans text-sm font-semibold text-white transition-colors hover:bg-white/[0.12] sm:w-auto"
                >
                  <Mail className="h-4 w-4 text-neutral-300" />
                  <span>difonzad@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Right: Direct Team Contacts */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <article className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-white/20">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                      Chinesiologo clinico e PT
                    </p>
                    <h3 className="mt-1 font-sans text-lg font-extrabold text-white">
                      Domenico Di Fonza
                    </h3>
                  </div>
                  <a
                    href="https://wa.me/393279299744?text=Ciao%20Domenico%2C%20ti%20scrivo%20dal%20sito%20DFD%20Studio."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 font-sans text-xs font-bold text-white transition-colors hover:bg-emerald-400"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href="https://instagram.com/domenico_difonza"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <InstagramIcon className="h-3 w-3" />
                    <span>@domenico_difonza</span>
                  </a>
                  <a
                    href="mailto:difonzad@gmail.com"
                    className="inline-flex items-center rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    difonzad@gmail.com
                  </a>
                </div>
              </article>

              <article className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-white/20">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-sky-400">
                      Dietista
                    </p>
                    <h3 className="mt-1 font-sans text-lg font-extrabold text-white">
                      Luana D&apos;Aversa
                    </h3>
                  </div>
                  <a
                    href="https://wa.me/393384868110?text=Ciao%20Luana%2C%20ti%20scrivo%20dal%20sito%20DFD%20Studio."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 font-sans text-xs font-bold text-white transition-colors hover:bg-emerald-400"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href="https://instagram.com/dietista.luanadaversa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <InstagramIcon className="h-3 w-3" />
                    <span>@dietista.luanadaversa</span>
                  </a>
                  <a
                    href="mailto:luanadaversa97@gmail.com"
                    className="inline-flex items-center rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:bg-white/15 hover:text-white"
                  >
                    luanadaversa97@gmail.com
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Navigation & Social Bar */}
        <div className="relative z-10 border-t border-white/10 px-6 py-6 sm:px-10 md:px-14">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            {/* Brand & Legal */}
            <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
              <div className="flex items-center gap-2 font-sans text-sm font-bold tracking-tight text-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/app/dfd-app-icon.jpg"
                  alt="DFD Studio"
                  className="h-6 w-6 rounded-lg border border-white/15 object-cover"
                />
                <span>DFD Studio</span>
                <span className="text-neutral-600">·</span>
                <span className="font-normal text-neutral-400">
                  © {new Date().getFullYear()} Tutti i diritti riservati
                </span>
              </div>
              <p className="font-mono text-xs text-neutral-300">
                P.IVA 03239490646 · Dott. Domenico Di Fonza · Campobasso (CB) &amp; Online
              </p>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-wrap items-center justify-center gap-5 font-sans text-xs font-medium text-neutral-400">
              <Link href="/#percorso" className="transition-colors hover:text-white">
                Pacchetti
              </Link>
              <Link href="/app" className="transition-colors hover:text-white">
                App Coaching
              </Link>
              <Link href="/bio" className="transition-colors hover:text-white">
                Biografia
              </Link>
              <Link href="/research" className="transition-colors hover:text-white">
                Pubblicazioni
              </Link>
              <Link href="/blog" className="transition-colors hover:text-white">
                Blog
              </Link>
              <Link href="/admin" className="transition-colors hover:text-white">
                Admin
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="https://www.instagram.com/domenico_difonza/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Domenico Di Fonza"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-neutral-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/domenico.fonza/?locale=it_IT"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Domenico Di Fonza"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-neutral-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href="https://www.linkedin.com/in/domenico-di-fonza-47b70b373/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Domenico Di Fonza"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-neutral-300 transition-colors hover:bg-white/15 hover:text-white"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
