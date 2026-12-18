"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";

const EASE = [0.22, 1, 0.36, 1] as const;

const NAV_LINKS = [
  { label: "Pacchetti", href: "/#percorso" },
  { label: "App Coaching", href: "/app" },
  { label: "Biografia", href: "/bio" },
  { label: "Pubblicazioni", href: "/research" },
  { label: "Blog", href: "/blog" },
  { label: "Contatti", href: "/#contatti" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 left-0 right-0 z-50 border-b border-black/[0.05] bg-white/85 backdrop-blur-xl transition-all">
        <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-4 sm:h-18 sm:px-6">
          {/* Brand: Minimalist Monogram & Typography */}
          <Link href="/" className="group flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/app/dfd-app-icon.jpg"
              alt="DFD Studio"
              width={44}
              height={44}
              className="h-10 w-10 rounded-xl border border-black/10 object-cover shadow-xs transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-sans text-sm font-extrabold leading-none tracking-tight text-[#111111]">
                DFD Studio
              </span>
              <span className="mt-0.5 font-sans text-[10px] font-semibold leading-tight tracking-wide text-neutral-400">
                Fitness, Longevity &amp; Wellness
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => {
              const isContact = link.href === "/#contatti";
              if (isContact) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="ml-2 rounded-full bg-[#111111] px-5 py-2 font-sans text-sm font-semibold text-white shadow-xs transition-all hover:scale-105 hover:bg-neutral-800 active:scale-95"
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-sans text-sm font-medium text-neutral-600 transition-colors hover:text-black"
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Animated Mobile Hamburger Button */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Chiudi menu" : "Apri menu"}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-[#FAFAFA] text-[#111111] shadow-2xs transition-colors hover:bg-neutral-100 active:scale-95"
            >
              <span className="sr-only">Menu</span>
              <div className="flex h-3.5 w-4 flex-col items-center justify-between">
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { rotate: 45, y: 6 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.24, ease: EASE }}
                  className="block h-[2px] w-4 rounded-full bg-current"
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.18 }}
                  className="block h-[2px] w-4 rounded-full bg-current"
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { rotate: -45, y: -6 }
                      : { rotate: 0, y: 0 }
                  }
                  transition={{ duration: 0.24, ease: EASE }}
                  className="block h-[2px] w-4 rounded-full bg-current"
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Redesigned Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-white md:hidden"
          >
            {/* Top Bar inside Drawer */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-black/[0.06] px-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/app/dfd-app-icon.jpg"
                  alt="DFD Studio"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-xl border border-black/10 object-cover"
                />
                <div className="flex flex-col">
                  <span className="font-sans text-sm font-extrabold leading-none tracking-tight text-[#111111]">
                    DFD Studio
                  </span>
                  <span className="mt-0.5 font-sans text-[10px] font-semibold leading-tight text-neutral-400">
                    Fitness, Longevity &amp; Wellness
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Chiudi menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black/[0.08] bg-[#FAFAFA] text-[#111111] transition-colors hover:bg-neutral-100 active:scale-95"
              >
                <div className="relative h-4 w-4">
                  <span className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 rotate-45 rounded-full bg-current" />
                  <span className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
                </div>
              </button>
            </div>

            {/* Main Navigation Links (8pt grid, clean typography) */}
            <nav className="flex flex-1 flex-col justify-center px-6 py-6">
              <div className="divide-y divide-black/[0.06]">
                {NAV_LINKS.map((link, idx) => {
                  const isActive =
                    link.href === pathname ||
                    (link.href === "/#percorso" && pathname === "/");

                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.32, delay: 0.04 * idx, ease: EASE }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="group flex items-center justify-between py-4 font-sans transition-colors"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs font-semibold text-neutral-400">
                            0{idx + 1}
                          </span>
                          <span
                            className={`text-2xl font-extrabold tracking-tight transition-colors ${
                              isActive
                                ? "text-emerald-600"
                                : "text-[#111111] group-hover:text-emerald-600"
                            }`}
                          >
                            {link.label}
                          </span>
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-neutral-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </nav>

            {/* Bottom Action Panel */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2, ease: EASE }}
              className="shrink-0 border-t border-black/[0.06] bg-[#FAFAFA] px-6 py-6"
            >
              <div className="flex flex-col gap-3">
                <a
                  href="https://wa.me/393279299744?text=Ciao%20DFD%20Studio%2C%20vorrei%20informazioni%20sui%20vostri%20percorsi."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-4 font-sans text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition-all active:scale-[0.98]"
                >
                  <span>Inizia il tuo percorso</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-neutral-500">
                <span className="font-sans font-medium">Campobasso (CB) &amp; Online</span>
                <a
                  href="https://instagram.com/dfd.studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans font-semibold text-neutral-700 hover:text-black"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>@dfd.studio</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
