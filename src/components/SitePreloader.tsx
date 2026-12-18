"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import StrokeText from "./StrokeText";

export function SitePreloader() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  const [visible, setVisible] = useState(!isAdmin);
  const [lifting, setLifting] = useState(false);

  useEffect(() => {
    if (isAdmin) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const immediateTimer = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(immediateTimer);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Start curtain lift right after StrokeText finishes drawing + filling
    const liftTimer = setTimeout(() => {
      setLifting(true);
      document.body.style.overflow = prevOverflow;
    }, 2150);

    // Unmount completely after curtain lift completes
    const doneTimer = setTimeout(() => {
      setVisible(false);
    }, 3050);

    return () => {
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-preloader"
          initial={{ y: 0 }}
          animate={{ y: lifting ? "-100%" : 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#111111] px-6 will-change-transform"
          aria-hidden={lifting}
        >
          {/* Subtle emerald ambient glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[120px]"
          />

          <motion.div
            animate={lifting ? { opacity: 0, y: -24 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center"
          >
            <StrokeText
              text="DFD Studio"
              strokeColor="#10B981"
              fillColor="#FFFFFF"
              strokeWidth={1.6}
              drawDuration={1.1}
              fillDelay={0.1}
              stagger={0.045}
              ease="power2.out"
              trigger="mount"
              fillMode="wipe"
              wipeFrom="left"
              fontSize={120}
              fontWeight={800}
              letterSpacing={-3}
              shadowColor="#10B981"
              className="mx-auto max-w-[90vw] sm:max-w-[640px]"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-sans text-base font-semibold uppercase tracking-[0.2em] text-neutral-100 sm:text-xl md:text-2xl"
            >
              Fitness · Longevity · Wellness
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
