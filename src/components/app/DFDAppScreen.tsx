"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Battery,
  Calendar,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Dumbbell,
  Flame,
  Footprints,
  Heart,
  Home as HomeIcon,
  Info,
  LayoutGrid,
  ListChecks,
  Megaphone,
  MessageSquare,
  Mic,
  Moon,
  MoreHorizontal,
  Package,
  Play,
  Plus,
  Ruler,
  Send,
  Signal,
  Timer,
  User,
  Utensils,
  Wifi,
} from "lucide-react";
import { cn } from "@/lib/utils";

type AppTab = "home" | "allenamento" | "nutrizione" | "chat" | "altro";

const LIME = "#B9FF4B";
const BG_CREAM = "#F6F8F1";
const TEXT_DARK = "#171F14";

export default function DFDAppScreen() {
  const [tab, setTab] = useState<AppTab>("home");
  const [workoutOpen, setWorkoutOpen] = useState(false);
  const [restOpen, setRestOpen] = useState(false);
  const [completedSets, setCompletedSets] = useState<number[]>([1]);
  const [restSeconds, setRestSeconds] = useState(89);
  const [restPaused, setRestPaused] = useState(false);

  // Countdown timer when rest modal is open
  useEffect(() => {
    if (!restOpen || restPaused) return;
    const interval = setInterval(() => {
      setRestSeconds((prev) => (prev <= 1 ? 90 : prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [restOpen, restPaused]);

  const toggleSet = (setNumber: number) => {
    setCompletedSets((prev) => {
      const exists = prev.includes(setNumber);
      if (!exists) {
        setRestSeconds(90);
        setRestPaused(false);
        setRestOpen(true);
        return [...prev, setNumber];
      }
      return prev.filter((s) => s !== setNumber);
    });
  };

  return (
    <div
      className="relative flex size-full flex-col overflow-hidden select-none font-sans"
      style={{ backgroundColor: BG_CREAM, color: TEXT_DARK }}
    >
      {/* iOS Status Bar */}
      <StatusBar />

      {/* Main Tab Views */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-0"
          >
            {tab === "home" && (
              <HomeView
                onResumeWorkout={() => setWorkoutOpen(true)}
                onOpenAltro={() => setTab("altro")}
              />
            )}
            {tab === "allenamento" && (
              <AllenamentoView onResumeWorkout={() => setWorkoutOpen(true)} />
            )}
            {tab === "nutrizione" && <NutrizioneView />}
            {tab === "chat" && <ChatView />}
            {tab === "altro" && <AltroView />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Bottom Navigation Bar (exact match to video) */}
      <BottomDock activeTab={tab} onSelectTab={(t) => {
        setWorkoutOpen(false);
        setRestOpen(false);
        setTab(t);
      }} />

      {/* Live Workout Session Sheet ("Giorno B") */}
      <AnimatePresence>
        {workoutOpen && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="absolute inset-0 z-40 flex flex-col"
            style={{ backgroundColor: BG_CREAM }}
          >
            <StatusBar />
            <WorkoutLiveSession
              completedSets={completedSets}
              onToggleSet={toggleSet}
              onOpenTimer={() => {
                setRestSeconds(90);
                setRestPaused(false);
                setRestOpen(true);
              }}
              onClose={() => setWorkoutOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rest Timer Overlay ("Recupero. 01:30") */}
      <AnimatePresence>
        {restOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-50 flex flex-col"
            style={{ backgroundColor: "rgba(246, 248, 241, 0.96)", backdropFilter: "blur(12px)" }}
          >
            <StatusBar />
            <RestTimerOverlay
              seconds={restSeconds}
              paused={restPaused}
              onAdd15={() => setRestSeconds((s) => Math.min(300, s + 15))}
              onTogglePause={() => setRestPaused((p) => !p)}
              onSkip={() => setRestOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex h-[44px] shrink-0 items-center justify-between px-6 pt-1 text-[12px] font-bold tracking-tight text-[#171F14]">
      <span>09:40</span>
      <span className="flex items-center gap-1.5">
        <Signal className="size-3" strokeWidth={2.5} />
        <Wifi className="size-3" strokeWidth={2.5} />
        <Battery className="size-4" strokeWidth={2.2} />
      </span>
    </div>
  );
}

/* ─────────────────────────── 1. HOME TAB ─────────────────────────── */

function HomeView({
  onResumeWorkout,
  onOpenAltro,
}: {
  onResumeWorkout: () => void;
  onOpenAltro: () => void;
}) {
  const days = [
    { d: "L", num: "19", done: true, active: false },
    { d: "M", num: "20", done: false, active: true },
    { d: "M", num: "21", done: false, active: false },
    { d: "G", num: "22", done: false, active: false },
    { d: "V", num: "23", done: false, active: false },
    { d: "S", num: "24", done: false, active: false },
    { d: "D", num: "25", done: false, active: false },
  ];

  return (
    <div className="hide-scrollbar h-full overflow-y-auto px-4 pb-24 pt-1 space-y-3">
      {/* Top Coach Identity Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-full bg-white border border-black/10 shadow-2xs">
            <span className="text-[8px] font-black tracking-tighter text-[#171F14]">dfd</span>
          </div>
          <div>
            <p className="text-[13px] font-extrabold leading-tight">Domenico D.</p>
            <p className="text-[10px] font-medium text-neutral-500 leading-tight">DFD Studio</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenAltro}
          className="flex size-9 items-center justify-center rounded-full font-extrabold text-[13px] text-[#171F14] shadow-2xs cursor-pointer"
          style={{ backgroundColor: LIME }}
        >
          D
        </button>
      </div>

      {/* Greeting */}
      <div className="pt-1">
        <h3 className="text-[24px] font-black tracking-tight leading-none text-[#171F14]">
          Ciao, Domenico.
        </h3>
        <p className="mt-1 text-[11px] font-medium text-neutral-500">Martedì 20 Ottobre</p>
      </div>

      {/* Questionnaire Alert Card */}
      <button
        type="button"
        onClick={onOpenAltro}
        className="w-full flex items-center gap-3 rounded-2xl border-[1.5px] border-[#365327] bg-white p-3 text-left shadow-2xs transition-transform active:scale-[0.98] cursor-pointer"
      >
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF9CA] text-[#2D4A1E]">
          <ListChecks className="size-4.5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-extrabold text-[#171F14] leading-snug">
            1 questionario da compilare
          </p>
          <p className="text-[10px] text-neutral-500 leading-tight mt-0.5">
            Il tuo coach ha bisogno di qualche informazione
          </p>
        </div>
        <ChevronRight className="size-4 text-neutral-400 shrink-0" />
      </button>

      {/* Active Workout Card */}
      <div className="rounded-[22px] bg-white p-3.5 shadow-2xs border border-black/[0.04]">
        <div className="flex items-center justify-between pb-2.5 border-b border-black/[0.05]">
          <div className="flex items-center gap-2">
            <Dumbbell className="size-4 text-[#4C7A34]" />
            <span className="text-[13px] font-extrabold">Allenamento</span>
          </div>
          <ChevronRight className="size-3.5 text-neutral-400" />
        </div>

        <div className="pt-2.5">
          <p className="text-[10px] font-semibold text-neutral-500">In corso</p>
          <p className="text-[18px] font-black tracking-tight text-[#171F14] leading-tight">
            Giorno B
          </p>
          <p className="text-[10px] text-neutral-400 mt-0.5">Iniziato alle 14:01</p>

          <button
            type="button"
            onClick={onResumeWorkout}
            className="mt-3 w-full rounded-xl py-2.5 text-[12px] font-extrabold text-[#171F14] shadow-xs transition-transform active:scale-[0.98] cursor-pointer"
            style={{ backgroundColor: LIME }}
          >
            Riprendi
          </button>
        </div>
      </div>

      {/* Questa Settimana Card */}
      <div className="rounded-[22px] bg-white p-3.5 shadow-2xs border border-black/[0.04]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-[#4C7A34]" />
            <span className="text-[13px] font-extrabold">Questa settimana</span>
          </div>
          <span className="text-[10px] font-semibold text-neutral-400">1 allenamento</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {days.map((item, idx) => (
            <div
              key={idx}
              className={cn(
                "flex flex-col items-center justify-between rounded-xl py-2 px-1 text-center",
                item.active ? "text-[#171F14] font-black" : "bg-[#F4F6EE] text-neutral-600"
              )}
              style={item.active ? { backgroundColor: LIME } : undefined}
            >
              <span className="text-[9px] font-semibold opacity-70">{item.d}</span>
              <span className="text-[12px] font-extrabold my-0.5">{item.num}</span>
              <span className="h-2.5 flex items-center justify-center">
                {item.done ? <Check className="size-2.5 text-[#365327]" strokeWidth={3} /> : null}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Oggi Card (Apple Health sync) */}
      <div className="rounded-[22px] bg-white p-3.5 shadow-2xs border border-black/[0.04]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Footprints className="size-4 text-[#4C7A34]" />
            <span className="text-[13px] font-extrabold">Oggi</span>
          </div>
          <span className="text-[10px] font-medium text-neutral-400 flex items-center gap-0.5">
            alle 09:40 <ChevronRight className="size-3" />
          </span>
        </div>

        <div className="flex items-baseline gap-1.5 mb-2.5">
          <span className="text-[24px] font-black tracking-tight">190</span>
          <span className="text-[11px] font-medium text-neutral-400">passi</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          <div className="rounded-xl bg-[#F4F6EE] p-2">
            <Flame className="size-3.5 text-neutral-500 mb-1" />
            <p className="text-[12px] font-extrabold">3</p>
            <p className="text-[9px] text-neutral-400">kcal attive</p>
          </div>
          <div className="rounded-xl bg-[#F4F6EE] p-2">
            <Footprints className="size-3.5 text-neutral-500 mb-1" />
            <p className="text-[12px] font-extrabold">24</p>
            <p className="text-[9px] text-neutral-400">min di attività</p>
          </div>
          <div className="rounded-xl bg-[#F4F6EE] p-2">
            <Moon className="size-3.5 text-neutral-500 mb-1" />
            <p className="text-[12px] font-extrabold">7h 40m</p>
            <p className="text-[9px] text-neutral-400">sonno</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── 2. ALLENAMENTO TAB ─────────────────────────── */

function AllenamentoView({ onResumeWorkout }: { onResumeWorkout: () => void }) {
  const [subTab, setSubTab] = useState<"programma" | "svolti">("programma");
  const [week, setWeek] = useState(1);

  const days = [
    {
      name: "Giorno A",
      desc: "Abduzioni sdraiato su un fianco + Abduzioni in piedi alla macchina...",
      done: true,
    },
    {
      name: "Giorno B",
      desc: "Abduzioni in piedi alla macchina, Abduzioni con elastico, Abduzion...",
      done: false,
    },
    {
      name: "Giorno C",
      desc: "Abduzioni con elastico, Abduzioni in piedi alla macchina, Abduzioni...",
      done: false,
    },
  ];

  return (
    <div className="hide-scrollbar h-full overflow-y-auto px-4 pb-24 pt-1 space-y-3">
      <div>
        <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-500">
          PROGRAMMA DI DOMENICO D.
        </p>
        <h3 className="text-[24px] font-black tracking-tight leading-none text-[#171F14]">
          Allenamento.
        </h3>
      </div>

      {/* Segmented Control */}
      <div className="grid grid-cols-2 rounded-xl bg-[#E8ECE0] p-1">
        <button
          type="button"
          onClick={() => setSubTab("programma")}
          className={cn(
            "rounded-lg py-1.5 text-[11px] font-bold transition-all cursor-pointer",
            subTab === "programma" ? "bg-white text-[#171F14] shadow-2xs" : "text-neutral-500"
          )}
        >
          Programma
        </button>
        <button
          type="button"
          onClick={() => setSubTab("svolti")}
          className={cn(
            "rounded-lg py-1.5 text-[11px] font-bold transition-all cursor-pointer",
            subTab === "svolti" ? "bg-white text-[#171F14] shadow-2xs" : "text-neutral-500"
          )}
        >
          Svolti
        </button>
      </div>

      <div>
        <p className="text-[13px] font-extrabold text-[#171F14]">Ipertrofia & Biomeccanica</p>
        <p className="text-[10px] text-neutral-400">Inizia lunedì 26 ottobre</p>
      </div>

      {/* Bright Lime Banner: ALLENAMENTO IN CORSO */}
      <div
        className="rounded-[20px] p-3.5 shadow-xs"
        style={{ backgroundColor: LIME }}
      >
        <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#263819]/80">
          ALLENAMENTO IN CORSO
        </p>
        <p className="text-[19px] font-black text-[#171F14] leading-tight mt-0.5">
          Giorno B
        </p>
        <button
          type="button"
          onClick={onResumeWorkout}
          className="mt-2.5 w-full rounded-xl bg-[#0F190C] py-2.5 text-[12px] font-bold text-white transition-transform active:scale-[0.98] cursor-pointer"
        >
          Riprendi
        </button>
      </div>

      {/* Week selector pills */}
      <div className="hide-scrollbar flex gap-1.5 overflow-x-auto py-0.5">
        {[1, 2, 3, 4].map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setWeek(w)}
            className={cn(
              "shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer",
              week === w ? "text-[#171F14]" : "bg-[#E8ECE0]/70 text-neutral-600"
            )}
            style={week === w ? { backgroundColor: LIME } : undefined}
          >
            Settimana {w}
          </button>
        ))}
      </div>

      {/* Workout Days List */}
      <div className="space-y-2">
        {days.map((d) => (
          <div
            key={d.name}
            onClick={onResumeWorkout}
            className="flex items-center gap-2.5 rounded-2xl bg-white p-3 shadow-2xs border border-black/[0.04] cursor-pointer hover:border-black/15 transition-colors"
          >
            <div
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full border",
                d.done
                  ? "bg-[#3C6328] border-[#3C6328] text-white"
                  : "border-neutral-300 bg-white"
              )}
            >
              {d.done && <Check className="size-3" strokeWidth={3} />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-extrabold text-[#171F14]">{d.name}</p>
              <p className="truncate text-[10px] text-neutral-400">{d.desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#EAF9CA] px-2.5 py-1.5 text-[10px] font-extrabold text-[#2D4A1E]">
              <Play className="size-2.5 fill-current" />
              Inizia
            </span>
          </div>
        ))}
      </div>

      {/* Tutti gli esercizi */}
      <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-2xs border border-black/[0.04]">
        <div className="flex size-8 items-center justify-center rounded-xl bg-[#EAF9CA] text-[#2D4A1E]">
          <ClipboardList className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-extrabold">Tutti gli esercizi</p>
          <p className="text-[10px] text-neutral-400">Cerca per nome o gruppo muscolare</p>
        </div>
        <ChevronRight className="size-4 text-neutral-400" />
      </div>
    </div>
  );
}

/* ─────────────────────────── LIVE WORKOUT SESSION ─────────────────────────── */

function WorkoutLiveSession({
  completedSets,
  onToggleSet,
  onOpenTimer,
  onClose,
}: {
  completedSets: number[];
  onToggleSet: (setNumber: number) => void;
  onOpenTimer: () => void;
  onClose: () => void;
}) {
  return (
    <div className="hide-scrollbar flex-1 overflow-y-auto px-4 pb-10 pt-1 space-y-3">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onClose}
          className="flex size-8 items-center justify-center rounded-full bg-[#E8ECE0] text-[#171F14] cursor-pointer"
        >
          <ChevronDown className="size-4" />
        </button>
        <span className="rounded-full border border-black/15 bg-white px-3 py-1 text-[11px] font-bold tabular-nums">
          42:18
        </span>
      </div>

      <div>
        <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">
          ALLENAMENTO IN CORSO
        </p>
        <h3 className="text-[22px] font-black tracking-tight text-[#171F14] leading-tight">
          Giorno B
        </h3>
        <p className="text-[11px] font-medium text-neutral-500">
          Esercizio 1 di 3 · Abduzioni in piedi alla macchina
        </p>
      </div>

      {/* Main Exercise Card */}
      <div className="rounded-[22px] bg-white p-3.5 shadow-2xs border border-black/[0.05]">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-[14px] font-extrabold leading-snug text-[#171F14]">
            Abduzioni in piedi alla macchina
          </h4>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F4F6EE] px-2.5 py-1 text-[10px] font-bold text-[#3C6328]">
            <Info className="size-3" />
            Scheda
          </span>
        </div>

        <p className="mt-1.5 text-[11px] font-bold text-[#3C6328]">3 × 10 · rec. 90 s</p>
        <p className="text-[10px] text-neutral-400 mt-0.5">
          Ultima volta: 60×10, 60×10, 60×10
        </p>

        {/* Sets Header */}
        <div className="mt-3 grid grid-cols-12 items-center text-[9px] font-bold uppercase tracking-wider text-neutral-400 px-1">
          <span className="col-span-2">SERIE</span>
          <span className="col-span-4 text-center">KG</span>
          <span className="col-span-4 text-center">RIP</span>
          <span className="col-span-2 text-right">FATTO</span>
        </div>

        {/* Sets Rows */}
        <div className="mt-1.5 space-y-1.5">
          {[1, 2, 3].map((setNum) => {
            const isDone = completedSets.includes(setNum);
            return (
              <div
                key={setNum}
                className="grid grid-cols-12 items-center gap-1.5 py-1"
              >
                <span className="col-span-2 text-[12px] font-bold text-neutral-600 pl-1">
                  {setNum}
                </span>
                <div className="col-span-4 rounded-xl bg-[#EBECE6] py-2 text-center text-[13px] font-extrabold text-[#171F14]">
                  60
                </div>
                <div className="col-span-4 rounded-xl bg-[#EBECE6] py-2 text-center text-[13px] font-extrabold text-[#171F14]">
                  10
                </div>
                <div className="col-span-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onToggleSet(setNum)}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-xl transition-all cursor-pointer",
                      isDone ? "text-[#171F14]" : "bg-[#EBECE6] text-neutral-400"
                    )}
                    style={isDone ? { backgroundColor: LIME } : undefined}
                  >
                    {isDone ? (
                      <Check className="size-4" strokeWidth={3} />
                    ) : (
                      <span className="size-3.5 rounded-full border-2 border-neutral-400" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="mt-2.5 text-[11px] font-bold text-[#3C6328] flex items-center gap-1"
        >
          <Plus className="size-3" /> Aggiungi serie
        </button>
      </div>

      {/* Voice & Timer Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onOpenTimer}
          className="flex items-center justify-center gap-1.5 rounded-2xl bg-white py-2.5 text-[11px] font-extrabold text-[#171F14] border border-black/[0.06] shadow-2xs cursor-pointer"
        >
          <Mic className="size-3.5 text-[#3C6328]" />
          Serie a voce
        </button>
        <button
          type="button"
          onClick={onOpenTimer}
          className="flex items-center justify-center gap-1.5 rounded-2xl bg-white py-2.5 text-[11px] font-extrabold text-[#171F14] border border-black/[0.06] shadow-2xs cursor-pointer"
        >
          <Timer className="size-3.5 text-[#3C6328]" />
          Timer
        </button>
      </div>

      {/* Prossimo Esercizio */}
      <div className="flex items-center gap-2.5 rounded-2xl bg-white p-3 border border-black/[0.05]">
        <ChevronLeft className="size-4 text-neutral-400" />
        <div>
          <p className="text-[8px] font-bold uppercase tracking-wider text-neutral-400">
            PROSSIMO
          </p>
          <p className="text-[12px] font-extrabold text-[#171F14]">Abduzioni con elastico</p>
          <p className="text-[10px] text-neutral-400">3 serie</p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── REST TIMER OVERLAY ("Recupero.") ─────────────────────────── */

function RestTimerOverlay({
  seconds,
  paused,
  onAdd15,
  onTogglePause,
  onSkip,
}: {
  seconds: number;
  paused: boolean;
  onAdd15: () => void;
  onTogglePause: () => void;
  onSkip: () => void;
}) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  const progress = Math.min(1, seconds / 90);
  const circumference = 2 * Math.PI * 76;

  return (
    <div className="flex flex-1 flex-col justify-between px-5 pb-8 pt-4">
      <div>
        <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">
          RECUPERO
        </p>
        <h3 className="text-[24px] font-black tracking-tight text-[#171F14]">
          Recupero.
        </h3>
      </div>

      {/* Circular Countdown Ring */}
      <div className="relative mx-auto flex size-48 items-center justify-center">
        <svg className="size-full -rotate-90" viewBox="0 0 176 176">
          <circle
            cx="88"
            cy="88"
            r="76"
            fill="white"
            stroke="#E5E9DC"
            strokeWidth="10"
          />
          <circle
            cx="88"
            cy="88"
            r="76"
            fill="none"
            stroke="#486832"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[9px] font-semibold text-neutral-400">Tempo rimanente</span>
          <span className="text-[34px] font-black tabular-nums tracking-tight text-[#171F14] leading-none my-1">
            {formatted}
          </span>
          <span className="text-[10px] font-medium text-neutral-400">di 01:30</span>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onAdd15}
            className="rounded-2xl bg-white py-2.5 text-[12px] font-extrabold text-[#171F14] border border-black/10 shadow-2xs cursor-pointer"
          >
            + 15 secondi
          </button>
          <button
            type="button"
            onClick={onTogglePause}
            className="rounded-2xl bg-white py-2.5 text-[12px] font-extrabold text-[#171F14] border border-black/10 shadow-2xs cursor-pointer"
          >
            {paused ? "Riprendi" : "Pausa"}
          </button>
        </div>

        <div className="rounded-2xl bg-white p-3 border border-black/[0.06]">
          <p className="text-[8px] font-bold uppercase tracking-wider text-neutral-400">
            PROSSIMA SERIE
          </p>
          <p className="text-[12px] font-extrabold text-[#171F14] mt-0.5">
            Abduzioni in piedi alla macchina · 60 kg × 10
          </p>
        </div>

        <button
          type="button"
          onClick={onSkip}
          className="w-full rounded-2xl py-3 text-[13px] font-extrabold text-[#171F14] shadow-xs cursor-pointer"
          style={{ backgroundColor: LIME }}
        >
          Salta recupero
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────── 3. NUTRIZIONE TAB ─────────────────────────── */

function NutrizioneView() {
  const [dayType, setDayType] = useState<"on" | "off">("on");

  const macros =
    dayType === "on"
      ? { kcal: "2.480", pro: "175g", carb: "310g", fat: "58g" }
      : { kcal: "2.050", pro: "175g", carb: "190g", fat: "65g" };

  return (
    <div className="hide-scrollbar h-full overflow-y-auto px-4 pb-24 pt-1 space-y-3">
      <div>
        <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-500">
          PIANO NUTRIZIONALE
        </p>
        <h3 className="text-[24px] font-black tracking-tight leading-none text-[#171F14]">
          Nutrizione.
        </h3>
      </div>

      <div className="grid grid-cols-2 rounded-xl bg-[#E8ECE0] p-1">
        <button
          type="button"
          onClick={() => setDayType("on")}
          className={cn(
            "rounded-lg py-1.5 text-[11px] font-bold transition-all cursor-pointer",
            dayType === "on" ? "bg-white text-[#171F14] shadow-2xs" : "text-neutral-500"
          )}
        >
          Giorno ON
        </button>
        <button
          type="button"
          onClick={() => setDayType("off")}
          className={cn(
            "rounded-lg py-1.5 text-[11px] font-bold transition-all cursor-pointer",
            dayType === "off" ? "bg-white text-[#171F14] shadow-2xs" : "text-neutral-500"
          )}
        >
          Giorno OFF
        </button>
      </div>

      {/* Calorie & Macro Card */}
      <div className="rounded-[22px] bg-white p-3.5 shadow-2xs border border-black/[0.04]">
        <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
          TARGET GIORNALIERO
        </p>
        <div className="flex items-baseline gap-1.5 mt-0.5">
          <span className="text-[26px] font-black tracking-tight text-[#171F14]">
            {macros.kcal}
          </span>
          <span className="text-[11px] font-semibold text-neutral-400">kcal</span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-[#EAF9CA] p-2.5">
            <p className="text-[9px] font-bold text-[#2D4A1E]">Proteine</p>
            <p className="text-[14px] font-black text-[#171F14] mt-0.5">{macros.pro}</p>
          </div>
          <div className="rounded-xl bg-[#F4F6EE] p-2.5">
            <p className="text-[9px] font-bold text-neutral-500">Carboidrati</p>
            <p className="text-[14px] font-black text-[#171F14] mt-0.5">{macros.carb}</p>
          </div>
          <div className="rounded-xl bg-[#F4F6EE] p-2.5">
            <p className="text-[9px] font-bold text-neutral-500">Grassi</p>
            <p className="text-[14px] font-black text-[#171F14] mt-0.5">{macros.fat}</p>
          </div>
        </div>
      </div>

      {/* Meals list */}
      {[
        { meal: "Colazione", time: "08:00", desc: "Fiocchi d'avena, albume / yogurt greco, frutta secca" },
        { meal: "Pranzo Post-Workout", time: "13:30", desc: "Riso basmati, petto di pollo / merluzzo, olio EVO" },
        { meal: "Spuntino Pomeridiano", time: "17:30", desc: "Gallette di riso, fesa di tacchino / whey isolate" },
        { meal: "Cena", time: "20:30", desc: "Patate al forno / pane integrale, salmone / uova" },
      ].map((m) => (
        <div
          key={m.meal}
          className="rounded-2xl bg-white p-3 shadow-2xs border border-black/[0.04] flex items-center justify-between"
        >
          <div className="min-w-0 pr-2">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-extrabold text-[#171F14]">{m.meal}</span>
              <span className="text-[9px] font-semibold text-[#3C6328] bg-[#EAF9CA] px-2 py-0.5 rounded-full">
                {m.time}
              </span>
            </div>
            <p className="truncate text-[10px] text-neutral-500 mt-0.5">{m.desc}</p>
          </div>
          <ChevronRight className="size-4 text-neutral-400 shrink-0" />
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────── 4. CHAT TAB ─────────────────────────── */

function ChatView() {
  return (
    <div className="flex h-full flex-col justify-between px-4 pb-24 pt-1">
      {/* Header */}
      <div className="flex items-center justify-between py-1">
        <span className="w-7" />
        <span className="text-[13px] font-extrabold text-[#171F14]">Domenico D.</span>
        <span className="flex size-7 items-center justify-center rounded-full border border-black/15">
          <MoreHorizontal className="size-4 text-[#3C6328]" />
        </span>
      </div>

      {/* Center Dashed Card (exact match to 00:13 in video) */}
      <div className="my-auto rounded-[22px] border border-dashed border-[#B7C7A5] bg-white/80 p-6 text-center shadow-2xs">
        <div className="mx-auto mb-2.5 flex size-10 items-center justify-center rounded-2xl bg-[#EAF9CA] text-[#3C6328]">
          <MessageSquare className="size-5" />
        </div>
        <p className="text-[14px] font-extrabold text-[#171F14]">Scrivi a Domenico D.</p>
        <p className="mt-1 text-[10px] leading-relaxed text-neutral-500">
          Domande sull&apos;allenamento, dubbi, novità: il tuo coach ti risponde qui.
        </p>
      </div>

      {/* Input Bar */}
      <div className="flex items-center gap-2">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-2">
          <Camera className="size-4 text-neutral-400" />
          <span className="text-[11px] text-neutral-400">Scrivi un messaggio</span>
        </div>
        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-[#171F14] shadow-2xs"
          style={{ backgroundColor: LIME }}
        >
          <Send className="size-3.5" />
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────── 5. ALTRO TAB ─────────────────────────── */

function AltroView() {
  return (
    <div className="hide-scrollbar h-full overflow-y-auto px-4 pb-24 pt-1 space-y-3.5">
      <div>
        <p className="text-[9px] font-bold uppercase tracking-widest text-neutral-500">
          DOMENICO D.
        </p>
        <h3 className="text-[24px] font-black tracking-tight leading-none text-[#171F14]">
          Altro.
        </h3>
      </div>

      {/* Section 1: I TUOI PROGRESSI */}
      <div>
        <p className="mb-2 text-[9px] font-bold uppercase tracking-widest text-neutral-500">
          I TUOI PROGRESSI
        </p>
        <div className="grid grid-cols-2 gap-2">
          <AltroTile title="Misure" sub="Peso e circonferenze" Icon={Ruler} />
          <AltroTile title="Foto" sub="Fronte, lato, retro" Icon={Camera} />
          <AltroTile title="Storico carichi" sub="2 esercizi" Icon={Dumbbell} />
          <AltroTile title="Attività" sub="Corsa, bici, camminate" Icon={Footprints} />
        </div>
      </div>

      {/* Section 2: CON DOMENICO D. */}
      <div>
        <p className="mb-2 text-[9px] font-bold uppercase tracking-widest text-neutral-500">
          CON DOMENICO D.
        </p>
        <div className="grid grid-cols-2 gap-2">
          <AltroTile title="Questionari" sub="1 da compilare" Icon={ListChecks} />
          <AltroTile title="Prenota" sub="Orari liberi" Icon={Calendar} />
          <AltroTile title="Pacchetti" sub="Piano attivo" Icon={Package} />
          <AltroTile title="Bacheca" sub="Avvisi studio" Icon={Megaphone} />
        </div>
      </div>

      {/* Section 3: IMPOSTAZIONI */}
      <div>
        <p className="mb-2 text-[9px] font-bold uppercase tracking-widest text-neutral-500">
          IMPOSTAZIONI
        </p>
        <div className="grid grid-cols-2 gap-2">
          <AltroTile title="Integrazioni app" sub="App Salute collegata" Icon={Heart} />
          <AltroTile title="Profilo e account" sub="Con Domenico D." Icon={User} />
        </div>
      </div>
    </div>
  );
}

function AltroTile({
  title,
  sub,
  Icon,
}: {
  title: string;
  sub: string;
  Icon: React.ElementType;
}) {
  return (
    <div className="relative overflow-hidden rounded-[18px] bg-[#ECFBCD] p-3 min-h-[68px] flex flex-col justify-end border border-[#D8F3A2]">
      <Icon
        className="pointer-events-none absolute -right-1 -top-1 size-11 text-[#B9FF4B] opacity-75"
        strokeWidth={1.6}
      />
      <p className="relative z-10 text-[12px] font-extrabold text-[#171F14] leading-tight">
        {title}
      </p>
      <p className="relative z-10 text-[9px] font-medium text-neutral-600 leading-tight mt-0.5">
        {sub}
      </p>
    </div>
  );
}

/* ─────────────────────────── FLOATING BOTTOM DOCK ─────────────────────────── */

function BottomDock({
  activeTab,
  onSelectTab,
}: {
  activeTab: AppTab;
  onSelectTab: (t: AppTab) => void;
}) {
  const items: { id: AppTab; label: string; Icon: React.ElementType }[] = [
    { id: "home", label: "Home", Icon: HomeIcon },
    { id: "allenamento", label: "Allenamento", Icon: Dumbbell },
    { id: "nutrizione", label: "Nutrizione", Icon: Utensils },
    { id: "chat", label: "Chat", Icon: MessageSquare },
    { id: "altro", label: "Altro", Icon: LayoutGrid },
  ];

  return (
    <div className="pointer-events-auto absolute bottom-3 left-3 right-3 z-30">
      <div className="grid grid-cols-5 items-center rounded-full bg-white/95 p-1 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md border border-black/[0.06]">
        {items.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className={cn(
                "flex flex-col items-center justify-center rounded-full py-1.5 transition-colors cursor-pointer",
                active ? "bg-[#EAF9CA] text-[#263B1A]" : "text-[#171F14]/80 hover:text-black"
              )}
            >
              <Icon className="size-4" strokeWidth={2.2} />
              <span className="mt-0.5 text-[8.5px] font-extrabold tracking-tight">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
