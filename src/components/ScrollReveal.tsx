"use client";

import React, { useEffect, useRef, useMemo, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  enableBlur?: boolean;
  baseOpacity?: number;
  containerClassName?: string;
  textClassName?: string;
}

export default function ScrollReveal({
  children,
  enableBlur = true,
  baseOpacity = 0.15,
  containerClassName = "",
  textClassName = "",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const splitText = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    return text.split(/\s+/).filter(Boolean).map((word, index) => {
      return (
        <span
          className={`inline-block word mr-[0.28em] transition-colors duration-200 ${textClassName}`}
          key={index}
        >
          {word}
        </span>
      );
    });
  }, [children, textClassName]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const wordElements = el.querySelectorAll<HTMLElement>(".word");
    if (!wordElements.length) return;

    const ctx = gsap.context(() => {
      // Set initial states
      gsap.set(wordElements, {
        opacity: baseOpacity,
        filter: enableBlur ? "blur(4px)" : "none",
        y: 8,
      });

      // Animate words sequentially on scroll
      gsap.to(wordElements, {
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "bottom 40%",
          scrub: 1,
        },
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        stagger: 0.08,
        ease: "power2.out",
      });
    }, el);

    return () => ctx.revert();
  }, [baseOpacity, enableBlur]);

  return (
    <div ref={containerRef} className={`leading-relaxed ${containerClassName}`}>
      {typeof children === "string" ? splitText : children}
    </div>
  );
}
