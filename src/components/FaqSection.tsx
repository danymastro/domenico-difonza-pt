"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/types";
import { initialFaqs } from "@/lib/seed-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FaqSection({ faqs }: { faqs?: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = faqs && faqs.length > 0 ? faqs : initialFaqs;

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-black/[0.06] bg-white px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-8 text-center"
        >
          <div className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Informazioni utili
          </div>
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
            Domande frequenti
          </h2>
        </motion.div>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const paragraphs = item.answer
              .split(/\n+/)
              .map((p) => p.trim())
              .filter(Boolean);
            return (
              <motion.div
                key={item.id ?? item.question}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, ease: EASE, delay: idx * 0.06 }}
                className="overflow-hidden rounded-[24px] border border-neutral-200/80 bg-[#FAFAFA] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-sans text-base font-bold text-[#111111] sm:px-7 sm:py-6 sm:text-lg"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-emerald-700" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 px-6 pb-6 font-sans text-sm leading-relaxed text-neutral-600 sm:px-7 sm:text-base">
                        {paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
