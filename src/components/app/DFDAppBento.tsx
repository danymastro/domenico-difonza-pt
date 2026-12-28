"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Camera,
  Check,
  ClipboardList,
  Dumbbell,
  Heart,
  Ruler,
  ShoppingBasket,
  Utensils,
} from "lucide-react";
import { Iphone } from "@/components/ui/iphone";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.72, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({
  title,
  desc,
  dark,
}: {
  title: React.ReactNode;
  desc: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <h2
        className={cn(
          "text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl",
          dark ? "text-[#171F14]" : "text-[#111111]"
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mx-auto mt-5 max-w-md text-sm leading-relaxed md:text-base",
          dark ? "text-[#4B5545]" : "text-neutral-500"
        )}
      >
        {desc}
      </p>
    </Reveal>
  );
}

function FeatureCard({
  visual,
  title,
  desc,
  delay,
}: {
  visual: React.ReactNode;
  title: string;
  desc: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="flex h-full flex-col overflow-hidden rounded-[28px] bg-[#F1F1F1] p-6 transition-shadow hover:shadow-xl md:rounded-[32px] md:p-8"
      >
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center md:min-h-[300px]">
          {visual}
        </div>
        <div className="mt-6 text-center">
          <h3 className="text-lg font-semibold tracking-tight text-[#111111]">{title}</h3>
          <p className="mx-auto mt-1.5 max-w-xs text-[13px] leading-relaxed text-neutral-500">
            {desc}
          </p>
        </div>
      </motion.div>
    </Reveal>
  );
}

const floatCard =
  "rounded-2xl bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,0.18)] border border-black/[0.04]";

function WorkoutVisual() {
  return (
    <div className="relative w-full max-w-[300px]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 0.5, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
        className={cn(floatCard, "absolute inset-x-6 -top-6 scale-95 p-3")}
      >
        <p className="text-[11px] text-neutral-400">Panca piana · 4 × 8</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
        className={cn(floatCard, "relative p-4")}
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex items-center gap-3">
            <span className="flex size-6 items-center justify-center rounded-full bg-[#3C6328] text-white">
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-neutral-900">Abduzioni alla macchina</p>
              <p className="text-[11px] text-neutral-400">Ultima volta: 60×10, 60×10, 60×10</p>
            </div>
            <span className="text-sm font-semibold tabular-nums text-neutral-900">60 kg</span>
          </div>
          <div className="mt-3 flex gap-1.5">
            <span className="rounded-md bg-[#EAF9CA] px-2 py-0.5 text-[10px] font-semibold text-[#3C6328]">
              Giorno B
            </span>
            <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-600">
              3 × 10
            </span>
          </div>
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 0.5, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
        className={cn(floatCard, "absolute inset-x-6 -bottom-6 scale-95 p-3")}
      >
        <p className="text-[11px] text-neutral-400">Rematore bilanciere · 3 × 10</p>
      </motion.div>
    </div>
  );
}

function MealPlannerVisual() {
  const days = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
  const meals = [
    { time: "Colazione", name: "Porridge d'avena & frutti rossi", kcal: "420 kcal" },
    { time: "Pranzo", name: "Riso basmati, salmone e zucchine", kcal: "680 kcal" },
    { time: "Cena", name: "Petto di pollo, patate e insalata", kcal: "590 kcal" },
  ];

  return (
    <div className="relative w-full max-w-[310px]">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: EASE }}
        className={cn(floatCard, "p-4")}
      >
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Utensils className="size-3.5 text-[#3C6328]" />
            <span className="text-xs font-bold text-neutral-900">Planner settimanale</span>
          </div>
          <span className="rounded-full bg-[#EAF9CA] px-2 py-0.5 text-[10px] font-bold text-[#3C6328]">
            2.150 kcal
          </span>
        </div>

        {/* Weekly day selector */}
        <div className="mb-3 grid grid-cols-7 gap-1">
          {days.map((d, i) => (
            <span
              key={d}
              className={cn(
                "rounded-lg py-1 text-center text-[10px] font-semibold",
                i === 2 ? "bg-[#3C6328] text-white" : "bg-neutral-100 text-neutral-500"
              )}
            >
              {d}
            </span>
          ))}
        </div>

        {/* Meals */}
        <div className="space-y-1.5">
          {meals.map((meal, idx) => (
            <motion.div
              key={meal.time}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + idx * 0.1, ease: EASE }}
              className="flex items-center justify-between rounded-xl bg-neutral-50 px-2.5 py-2"
            >
              <div className="min-w-0 pr-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#3C6328]">
                  {meal.time}
                </p>
                <p className="truncate text-[11px] font-medium text-neutral-800">{meal.name}</p>
              </div>
              <span className="shrink-0 text-[10px] font-semibold tabular-nums text-neutral-500">
                {meal.kcal}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

const BARS = [38, 52, 48, 66, 80, 74, 92];

function ProgressVisual() {
  return (
    <div className="relative w-full max-w-[300px]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: EASE }}
        className={cn(floatCard, "p-4")}
      >
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] text-neutral-400">Tonnellaggio settimanale</p>
            <p className="text-2xl font-semibold tabular-nums text-neutral-900">
              12.480 <span className="text-sm text-neutral-400">kg</span>
            </p>
          </div>
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: "spring", stiffness: 260 }}
            className="rounded-full bg-[#EAF9CA] px-2 py-0.5 text-[10px] font-bold text-[#3C6328]"
          >
            +8%
          </motion.span>
        </div>
        <div className="mt-4 flex h-24 items-end gap-1.5">
          {BARS.map((v, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${v}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.06 }}
              className={cn("flex-1 rounded-md", i === BARS.length - 1 ? "bg-[#3C6328]" : "bg-neutral-200")}
            />
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.75, y: -10 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.45, type: "spring", stiffness: 220 }}
        className={cn(floatCard, "absolute -right-3 -top-5 flex items-center gap-2 px-3 py-2 md:-right-6")}
      >
        <Heart className="size-3.5 text-rose-500" />
        <span className="text-[11px] font-semibold text-neutral-800">Apple Salute</span>
      </motion.div>
    </div>
  );
}

function ShoppingListVisual() {
  const items = [
    { name: "Fiocchi d'avena integrali", qty: "500 g", done: true },
    { name: "Filetto di salmone fresco", qty: "400 g", done: true },
    { name: "Petto di pollo allevato a terra", qty: "800 g", done: false },
    { name: "Verdure di stagione & avocado", qty: "1,2 kg", done: false },
  ];

  return (
    <div className="w-full max-w-[305px]">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, ease: EASE }}
        className={cn(floatCard, "p-4")}
      >
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <ShoppingBasket className="size-3.5 text-[#3C6328]" />
            <span className="text-xs font-bold text-neutral-900">Lista della spesa</span>
          </div>
          <span className="rounded-full bg-[#EAF9CA] px-2 py-0.5 text-[10px] font-bold text-[#3C6328]">
            Settimana 3
          </span>
        </div>

        <div className="space-y-2">
          {items.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.12 + idx * 0.08, ease: EASE }}
              className="flex items-center gap-2.5 rounded-xl bg-neutral-50 px-2.5 py-2"
            >
              <span
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-md border",
                  item.done ? "border-[#3C6328] bg-[#3C6328] text-white" : "border-neutral-300 bg-white"
                )}
              >
                {item.done && <Check className="size-2.5" strokeWidth={3} />}
              </span>
              <span
                className={cn(
                  "flex-1 truncate text-xs font-medium",
                  item.done ? "text-neutral-400 line-through" : "text-neutral-800"
                )}
              >
                {item.name}
              </span>
              <span className="shrink-0 text-[10px] font-semibold tabular-nums text-neutral-500">
                {item.qty}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function PanelCard({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="h-full overflow-hidden rounded-[28px] bg-white/90 shadow-[0_20px_50px_-30px_rgba(60,99,40,0.25)] md:rounded-[36px]">
        {children}
      </div>
    </Reveal>
  );
}

const MODULES = [
  { icon: Calendar, label: "Home", text: "Allenamento in corso e calendario" },
  { icon: Ruler, label: "Misure", text: "Peso e circonferenze" },
  { icon: Camera, label: "Foto", text: "Fronte, lato, retro" },
  { icon: ClipboardList, label: "Questionari", text: "Check-in periodici" },
];

function QuestionnaireVisual() {
  return (
    <div className="mx-auto mt-6 w-full max-w-sm space-y-2.5">
      {["Come hai dormito questa settimana?", "Livello di fatica percepita", "Aderenza alla dieta"].map(
        (q, i) => (
          <motion.div
            key={q}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.15 + i * 0.12, ease: EASE }}
            className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white p-3 shadow-sm"
          >
            <motion.span
              initial={{ scale: 0.6 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.14, type: "spring", stiffness: 280 }}
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-md border",
                i < 2 ? "border-[#3C6328] bg-[#3C6328] text-white" : "border-slate-300"
              )}
            >
              {i < 2 && <Check className="size-3" strokeWidth={3} />}
            </motion.span>
            <span className="text-xs font-medium text-slate-800">{q}</span>
          </motion.div>
        )
      )}
    </div>
  );
}

function BookingVisual() {
  const slots = ["09:00", "10:30", "15:00", "17:30"];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
      className="mx-auto mt-6 w-full max-w-sm rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm"
    >
      <p className="text-[11px] font-medium text-slate-400">Check in studio · Giovedì</p>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {slots.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.2 + i * 0.08, ease: EASE }}
            className={cn(
              "rounded-xl py-2 text-center text-xs font-semibold tabular-nums",
              i === 1 ? "bg-[#B9FF4B] text-[#171F14] shadow-xs" : "bg-slate-100 text-slate-700"
            )}
          >
            {s}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function DFDAppBento() {
  return (
    <>
      {/* A. Features designed for your success */}
      <section className="px-3 py-20 md:px-5 md:py-28">
        <div className="mx-auto max-w-[1480px]">
          <SectionHeader
            title={
              <>
                Funzioni pensate
                <br />
                per i tuoi risultati.
              </>
            }
            desc="Ogni serie, ogni recupero, ogni progresso: tutto in un'unica app condivisa con il tuo coach."
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            <FeatureCard
              visual={<WorkoutVisual />}
              title="Scheda interattiva"
              desc="Esercizi, serie e carichi dell'ultima seduta sempre a portata di tocco."
            />
            <FeatureCard
              delay={0.08}
              visual={<MealPlannerVisual />}
              title="Piano alimentare e planner settimanale"
              desc="Pasti organizzati giorno per giorno con grammature, alternative e ricette pratiche."
            />
            <FeatureCard
              visual={<ProgressVisual />}
              title="Progressi misurabili"
              desc="Storico carichi, misure e dati di Apple Salute in un unico posto."
            />
            <FeatureCard
              delay={0.08}
              visual={<ShoppingListVisual />}
              title="Lista della spesa automatica"
              desc="Gli ingredienti del tuo piano settimanale pronti da spuntare direttamente al supermercato."
            />
          </div>
        </div>
      </section>

      {/* B. Everything handled — tinted panel with dotted bento */}
      <section className="px-3 pb-20 md:px-5 md:pb-28">
        <div className="relative mx-auto max-w-[1480px] overflow-hidden rounded-[32px] bg-gradient-to-b from-[#E3F5BC] via-[#EEF8D6] to-[#F4F6EE] px-4 py-14 md:rounded-[48px] md:px-12 md:py-20">
          <SectionHeader
            dark
            title="Tutto sotto controllo."
            desc="Dalla prima anamnesi al check in di fine mesociclo, ogni passaggio vive nella stessa app."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {/* Large card with dotted bg */}
            <PanelCard className="md:col-span-2">
              <div
                className="mx-auto grid max-w-5xl grid-cols-1 items-center justify-center gap-6 p-7 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10 md:px-14 md:py-12"
                style={{
                  backgroundImage: "radial-gradient(rgba(60,99,40,0.22) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              >
                <div className="max-w-lg">
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 220 }}
                    className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-white text-[#3C6328] shadow-sm"
                  >
                    <Dumbbell className="size-5" />
                  </motion.span>
                  <h3 className="text-3xl font-semibold leading-[1.05] tracking-tight text-[#171F14] md:text-5xl">
                    Allenamento guidato,
                    <br />
                    fatto bene.
                  </h3>
                  <p className="mt-5 max-w-md text-sm leading-relaxed text-[#4B5545] md:text-base">
                    Apri il giorno, registra le serie e segui il recupero. Tutto viene salvato nello
                    storico carichi, così alla seduta successiva sai esattamente come progredire.
                  </p>
                  <div className="mt-6 grid max-w-md grid-cols-2 gap-2.5">
                    {MODULES.map((m, idx) => (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 14, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease: EASE }}
                        className="flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-sm"
                      >
                        <m.icon className="size-4 shrink-0 text-[#3C6328]" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900">{m.label}</p>
                          <p className="truncate text-[10px] text-slate-500">{m.text}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 48, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="relative mx-auto w-[260px] md:mx-0 md:w-[300px]"
                >
                  <Iphone
                    videoSrc="/app/dfd-app-allenamento.mp4"
                    videoClassName="object-contain object-center"
                    screenBgClassName="bg-[#F6F7F1]"
                    hideNotch
                    aria-label="Video allenamento guidato App DFD Studio"
                    role="img"
                    className="dark"
                    shadowClassName="shadow-[0_30px_50px_rgba(15,23,42,0.25)]"
                  />
                </motion.div>
              </div>
            </PanelCard>

            <PanelCard delay={0.05}>
              <div className="p-7 md:p-9">
                <h3 className="text-xl font-semibold tracking-tight text-[#171F14]">
                  Check-in senza stress.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5545]">
                  I questionari richiesti dal coach arrivano in app: compili in un minuto e il piano
                  si calibra su di te.
                </p>
                <QuestionnaireVisual />
              </div>
            </PanelCard>

            <PanelCard delay={0.1}>
              <div className="p-7 md:p-9">
                <h3 className="text-xl font-semibold tracking-tight text-[#171F14]">
                  Prenota in studio.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5545]">
                  Consulta gli orari liberi e fissa i tuoi appuntamenti senza scambiarti dieci
                  messaggi.
                </p>
                <BookingVisual />
              </div>
            </PanelCard>
          </div>
        </div>
      </section>
    </>
  );
}
