"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const onScrollTriggerRefresh = () => {
      lenis.resize();
    };
    ScrollTrigger.addEventListener("refresh", onScrollTriggerRefresh);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Intercept same-page anchor links (e.g., #percorso or /#percorso) and scroll smoothly via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.includes("#")) return;

      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      const normalizedTargetPath = url.pathname.replace(/\/+$/, "") || "/";
      const normalizedCurrentPath = window.location.pathname.replace(/\/+$/, "") || "/";
      if (normalizedTargetPath !== normalizedCurrentPath) return;

      const hash = url.hash;
      if (!hash || hash === "#") return;

      const targetEl = document.querySelector<HTMLElement>(hash);
      if (!targetEl) return;

      e.preventDefault();
      window.history.pushState(null, "", hash);
      lenis.scrollTo(targetEl, {
        offset: -76,
        duration: 1.2,
      });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      ScrollTrigger.removeEventListener("refresh", onScrollTriggerRefresh);
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(tickerCallback);
    };
  }, []);

  // Refresh ScrollTrigger & Lenis dimensions on route transitions
  useEffect(() => {
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
      lenisRef.current?.resize();
    }, 220);

    const hash = window.location.hash;
    if (!hash || !lenisRef.current) {
      return () => clearTimeout(refreshTimer);
    }

    const hashTimer = setTimeout(() => {
      const targetEl = document.querySelector<HTMLElement>(hash);
      if (targetEl && lenisRef.current) {
        lenisRef.current.scrollTo(targetEl, {
          offset: -76,
          duration: 1.1,
        });
      }
    }, 240);

    return () => {
      clearTimeout(refreshTimer);
      clearTimeout(hashTimer);
    };
  }, [pathname]);

  return <>{children}</>;
}
