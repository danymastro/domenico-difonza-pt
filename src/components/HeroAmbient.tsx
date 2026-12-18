"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  MotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Flame,
  HeartPulse,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

type Props = {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
};

/* ------------------------------------------------------------------ */
/* Chart geometry                                                      */
/* ------------------------------------------------------------------ */

// Primary ascending performance curve with subtle supercompensation waves
const PRIMARY_CURVE =
  "M 0 330 C 120 318, 190 296, 280 278 C 360 262, 410 272, 490 242 C 580 208, 650 220, 740 186 C 840 148, 920 158, 1020 118 C 1130 74, 1210 88, 1320 52 C 1370 38, 1410 35, 1440 34";

// Secondary dashed projection / baseline curve
const BASELINE_CURVE =
  "M 0 342 C 240 326, 460 296, 720 246 C 980 196, 1210 144, 1440 108";

// 4 milestone coordinates sitting directly on PRIMARY_CURVE knots
const MILESTONES = [
  { x: 280, y: 278 },
  { x: 490, y: 242 },
  { x: 740, y: 186 },
  { x: 1020, y: 118 },
] as const;

// 20 slender rising progression bars spanning the hero background
const BG_BARS = [
  16, 20, 24, 22, 29, 34, 32, 40, 46, 44,
  53, 58, 56, 65, 72, 70, 79, 86, 92, 98,
];

const SPARK_PATH = "M 2 34 L 22 29 L 40 31 L 60 21 L 80 23 L 102 12 L 122 14 L 146 4";
const SEMG_PATH =
  "M 0 28 C 16 28, 22 24, 30 14 C 36 6, 42 30, 50 18 C 56 8, 64 2, 72 20 C 78 30, 86 22, 96 14 C 106 6, 114 28, 126 12 C 134 2, 144 26, 160 26";
const ECG_PATH =
  "M 0 24 L 30 24 L 37 24 L 43 15 L 49 24 L 57 24 L 63 4 L 70 40 L 76 19 L 81 24 L 114 24 L 121 24 L 127 17 L 133 24 L 176 24";
const LONGEVITY_PATH =
  "M 2 32 L 26 32 L 36 24 L 60 24 L 70 16 L 98 16 L 108 9 L 136 9 L 148 4";

const LEAN_BARS = [30, 38, 36, 52, 64, 80, 94];
const PLAN_BARS = [
  { label: "Forza", pct: 92 },
  { label: "Mobilità", pct: 78 },
  { label: "Cardio", pct: 84 },
] as const;
const SPINE_OFFSETS = [-7, 6, -5, 4, -3];
const WEEK_DAYS = [
  { d: "L", active: true },
  { d: "M", active: false },
  { d: "M", active: true },
  { d: "G", active: false },
  { d: "V", active: true },
  { d: "S", active: true },
  { d: "D", active: false },
] as const;

const ARC_CYCLE_MS = 6400;
const EMPTY_GAP_MS = 550;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function useCountUp(to: number, delay = 0.2, duration = 1.35) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const controls = animate(0, to, {
      delay,
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [to, delay, duration, reduce]);

  return reduce ? to : value;
}

/* ------------------------------------------------------------------ */
/* Slot 1 Cards (Top-Left: Metodo & Allenamento)                       */
/* ------------------------------------------------------------------ */

function LoadProgressionCard() {
  const reduce = useReducedMotion();
  const pct = useCountUp(38, 0.2, 1.3);

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        <TrendingUp className="h-3 w-3 text-emerald-600" />
        Progressione
      </div>
      <svg viewBox="0 0 150 38" className="my-1.5 h-8 w-full overflow-visible">
        <defs>
          <linearGradient id="hero-spark-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={`${SPARK_PATH} L 146 38 L 2 38 Z`}
          fill="url(#hero-spark-fill)"
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        />
        <motion.path
          d={SPARK_PATH}
          fill="none"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.12, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx="146"
          cy="4"
          r="3"
          fill="#059669"
          initial={{ scale: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.3 }}
        />
      </svg>
      <p className="flex items-baseline gap-1.5 font-sans">
        <span className="text-[17px] font-bold leading-none tracking-tight text-neutral-700 tabular-nums">
          +{Math.round(pct)}%
        </span>
        <span className="text-[10px] font-medium text-neutral-500">carico medio</span>
      </p>
    </div>
  );
}

function CustomPlanCard() {
  const reduce = useReducedMotion();

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        <SlidersHorizontal className="h-3 w-3 text-emerald-600" />
        Piano su misura
      </div>
      <div className="my-1.5 space-y-1.5">
        {PLAN_BARS.map((item, i) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className="w-11 font-sans text-[9.5px] font-semibold text-neutral-500">
              {item.label}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
              <motion.div
                className="h-full origin-left rounded-full bg-emerald-500"
                initial={{ scaleX: reduce ? item.pct / 100 : 0 }}
                animate={{ scaleX: item.pct / 100 }}
                transition={{
                  delay: 0.16 + i * 0.12,
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="font-sans text-[10.5px] font-semibold text-neutral-700">
        100% <span className="font-medium text-neutral-500">personalizzato</span>
      </p>
    </div>
  );
}

function BiomechanicsCard() {
  const reduce = useReducedMotion();

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        <Zap className="h-3 w-3 text-emerald-600" />
        Metodo scientifico
      </div>
      <svg viewBox="0 0 160 36" className="my-1.5 h-8 w-full overflow-visible">
        <line x1="0" y1="28" x2="160" y2="28" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="3 4" />
        <motion.path
          d={SEMG_PATH}
          fill="none"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.15, duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx="68"
          cy="6"
          r="2.5"
          fill="#059669"
          initial={{ scale: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.3 }}
        />
      </svg>
      <p className="font-sans text-[10.5px] font-semibold text-neutral-700">
        Zero <span className="font-medium text-neutral-500">improvvisazione</span>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Slot 2 Cards (Bottom-Left: Salute, Recupero & Postura)              */
/* ------------------------------------------------------------------ */

function HeartRateCard() {
  const reduce = useReducedMotion();

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between gap-1">
        <span className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
          <Activity className="h-3 w-3 text-emerald-600" />
          Frequenza
        </span>
        <span className="relative flex h-2 w-2 shrink-0">
          {!reduce && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 [animation-duration:2.4s]" />
          )}
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
      </div>
      <svg viewBox="0 0 176 44" className="my-1 h-8 w-full overflow-visible">
        <path d={ECG_PATH} fill="none" stroke="#E5E7EB" strokeWidth="1.4" />
        <motion.path
          d={ECG_PATH}
          fill="none"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
          animate={
            reduce
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: [0, 1, 1], opacity: [1, 1, 0] }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  duration: 3.1,
                  times: [0, 0.65, 1],
                  repeat: Infinity,
                  repeatDelay: 0.45,
                  ease: "easeInOut",
                }
          }
        />
      </svg>
      <p className="font-sans text-[17px] font-bold leading-none tracking-tight text-neutral-700 tabular-nums">
        58 <span className="text-xs font-semibold text-neutral-400">bpm</span>
        <span className="ml-2 text-[11px] font-bold text-emerald-700">−9</span>
      </p>
    </div>
  );
}

function PostureCard() {
  const reduce = useReducedMotion();
  const tension = useCountUp(76, 0.2, 1.25);

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        <ShieldCheck className="h-3 w-3 text-emerald-600" />
        Postura
      </div>
      <div className="relative my-1 flex h-9 items-center justify-center">
        <motion.div
          className="absolute h-8 w-px bg-emerald-400/70"
          initial={{ scaleY: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="relative flex flex-col items-center gap-1">
          {SPINE_OFFSETS.map((offset, i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-emerald-600"
              initial={{ x: reduce ? 0 : offset, backgroundColor: reduce ? "#059669" : "#d4d4d4" }}
              animate={{ x: 0, backgroundColor: "#059669" }}
              transition={{
                delay: 0.18 + i * 0.08,
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}
        </div>
        <span className="ml-4 font-sans text-[10px] font-medium leading-tight text-neutral-500">
          Asse articolare
          <br />
          <strong className="text-emerald-700">riallineato</strong>
        </span>
      </div>
      <p className="flex items-baseline gap-1.5 font-sans">
        <span className="text-[17px] font-bold leading-none tracking-tight text-neutral-700 tabular-nums">
          −{Math.round(tension)}%
        </span>
        <span className="text-[10px] font-medium text-neutral-500">tensioni</span>
      </p>
    </div>
  );
}

function EnergyCard() {
  const reduce = useReducedMotion();
  const vitality = useCountUp(64, 0.2, 1.3);

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        <Sparkles className="h-3 w-3 text-emerald-600" />
        Energia &amp; recupero
      </div>
      <div className="my-2 flex items-center gap-1.5">
        {[0, 1, 2, 3, 4].map((cell) => (
          <motion.span
            key={cell}
            className="h-5 flex-1 rounded-md bg-emerald-500"
            initial={{
              scaleY: reduce ? 1 : 0.45,
              opacity: reduce ? 1 : 0.18,
            }}
            animate={{
              scaleY: 1,
              opacity: cell === 4 ? 0.95 : 0.55 + cell * 0.1,
            }}
            transition={{
              delay: 0.15 + cell * 0.12,
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}
      </div>
      <p className="flex items-baseline gap-1.5 font-sans">
        <span className="text-[17px] font-bold leading-none tracking-tight text-neutral-700 tabular-nums">
          +{Math.round(vitality)}%
        </span>
        <span className="text-[10px] font-medium text-neutral-500">vitalità</span>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Slot 3 Cards (Top-Right: Obiettivi, Costanza & Coaching)            */
/* ------------------------------------------------------------------ */

function GoalRingCard() {
  const pct = useCountUp(88, 0.2, 1.35);
  const r = 22;
  const c = 2 * Math.PI * r;

  return (
    <div className="flex h-full items-center gap-2.5">
      <svg viewBox="0 0 56 56" className="h-12 w-12 shrink-0 -rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="#F1F5F4" strokeWidth="5" />
        <circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke="#059669"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
        />
      </svg>
      <div className="min-w-0">
        <p className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
          Obiettivo
        </p>
        <p className="font-sans text-[17px] font-bold leading-tight tracking-tight text-neutral-700 tabular-nums">
          {Math.round(pct)}%
        </p>
        <p className="font-sans text-[9.5px] font-medium leading-tight text-neutral-500">
          in progressione
        </p>
      </div>
    </div>
  );
}

function ConsistencyCard() {
  const reduce = useReducedMotion();

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-1.5 font-sans text-[9.5px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
        Costanza
      </div>
      <div className="my-1.5 flex items-center justify-between gap-0.5">
        {WEEK_DAYS.map((item, i) => (
          <motion.span
            key={`${item.d}-${i}`}
            className={`flex h-5 w-[18px] items-center justify-center rounded-[5px] font-sans text-[8.5px] font-bold ${
              item.active ? "bg-emerald-600 text-white" : "bg-neutral-100 text-neutral-400"
            }`}
            initial={{ scale: reduce ? 1 : 0.65, opacity: reduce ? 1 : 0.35 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.1 + i * 0.07,
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {item.d}
          </motion.span>
        ))}
      </div>
      <p className="font-sans text-[10.5px] font-semibold text-neutral-700">
        4/4 <span className="font-medium text-neutral-500">sessioni/sett.</span>
      </p>
    </div>
  );
}

function CoachingSupportCard() {
  const reduce = useReducedMotion();

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between gap-1">
        <span className="flex items-center gap-1 font-sans text-[9.5px] font-semibold uppercase tracking-[0.11em] text-neutral-400">
          <Smartphone className="h-3 w-3 shrink-0 text-emerald-600" />
          App &amp; coaching
        </span>
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          {!reduce && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 [animation-duration:2.6s]" />
          )}
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </span>
      </div>
      <div className="my-1 space-y-1">
        {["Check-in settimanale", "Feedback video"].map((label, i) => (
          <motion.div
            key={label}
            className="flex items-center gap-1.5 rounded-md bg-emerald-50/80 px-1.5 py-0.5 font-sans text-[9px] font-semibold leading-tight text-emerald-800"
            initial={{ opacity: reduce ? 1 : 0, x: reduce ? 0 : -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.16 + i * 0.2,
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
            <span className="truncate">{label}</span>
          </motion.div>
        ))}
      </div>
      <p className="font-sans text-[10.5px] font-semibold text-neutral-700">
        Sempre <span className="font-medium text-neutral-500">seguito</span>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Slot 4 Cards (Bottom-Right: Composizione Corporea & Longevità)      */
/* ------------------------------------------------------------------ */

function LeanMassCard() {
  const reduce = useReducedMotion();
  const kg = useCountUp(4.2, 0.2, 1.3);

  return (
    <div className="flex h-full flex-col justify-between">
      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        Massa magra
      </p>
      <p className="font-sans text-[17px] font-bold leading-tight tracking-tight text-neutral-700 tabular-nums">
        +{kg.toFixed(1).replace(".", ",")}{" "}
        <span className="text-xs font-semibold text-neutral-400">kg</span>
      </p>
      <div className="flex h-8 items-end gap-1.5">
        {LEAN_BARS.map((h, i) => (
          <motion.span
            key={i}
            initial={{ scaleY: reduce ? 1 : 0 }}
            animate={{ scaleY: 1 }}
            transition={{
              delay: 0.12 + i * 0.07,
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ height: `${h}%` }}
            className={`flex-1 origin-bottom rounded-[3px] ${
              i >= LEAN_BARS.length - 2 ? "bg-emerald-600" : "bg-neutral-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function NutritionCard() {
  const reduce = useReducedMotion();

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        <Flame className="h-3 w-3 text-emerald-600" />
        Alimentazione
      </div>
      <div className="my-2 space-y-1.5">
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-neutral-100">
          <motion.span
            className="h-full origin-left bg-emerald-600"
            style={{ width: "32%" }}
            initial={{ scaleX: reduce ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.span
            className="h-full origin-left bg-emerald-400"
            style={{ width: "44%" }}
            initial={{ scaleX: reduce ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.span
            className="h-full origin-left bg-neutral-300"
            style={{ width: "24%" }}
            initial={{ scaleX: reduce ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.45, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="flex justify-between font-sans text-[9px] font-bold uppercase tracking-wider text-neutral-400">
          <span className="text-emerald-700">PRO</span>
          <span>CARB</span>
          <span>FAT</span>
        </div>
      </div>
      <p className="font-sans text-[10.5px] font-semibold text-neutral-700">
        Senza <span className="font-medium text-neutral-500">diete rigide</span>
      </p>
    </div>
  );
}

function LongevityCard() {
  const reduce = useReducedMotion();
  const eff = useCountUp(24, 0.2, 1.3);

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        <HeartPulse className="h-3 w-3 text-emerald-600" />
        Longevità
      </div>
      <svg viewBox="0 0 150 34" className="my-1 h-8 w-full overflow-visible">
        <motion.path
          d={LONGEVITY_PATH}
          fill="none"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.14, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.circle
          cx="148"
          cy="4"
          r="3"
          fill="#059669"
          animate={reduce ? undefined : { scale: [1, 1.45, 1], opacity: [1, 0.65, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
          style={{ transformOrigin: "148px 4px" }}
        />
      </svg>
      <p className="flex items-baseline gap-1.5 font-sans">
        <span className="text-[17px] font-bold leading-none tracking-tight text-neutral-700 tabular-nums">
          +{Math.round(eff)}%
        </span>
        <span className="text-[10px] font-medium text-neutral-500">efficienza</span>
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Rotating Benefit Slot                                               */
/* ------------------------------------------------------------------ */

type CardDef = { id: string; render: () => React.ReactNode };

type SlotConfig = {
  className: string;
  depth: number;
  floatDelay: number;
  floatDuration: number;
};

type OrbitEntry = {
  slot: number;
  cardIdx: number;
  key: number;
};

const INITIAL_ENTRIES: OrbitEntry[] = [
  { slot: 0, cardIdx: 0, key: 0 },
  { slot: 2, cardIdx: 1, key: 1 },
];

function OrbitAnchor({
  config,
  side,
  pointerX,
  pointerY,
  entry,
  card,
  reduce,
}: {
  config: SlotConfig;
  side: "left" | "right";
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  entry: OrbitEntry | undefined;
  card: CardDef | undefined;
  reduce: boolean;
}) {
  const px = useTransform(pointerX, [-0.5, 0.5], [-config.depth, config.depth]);
  const py = useTransform(pointerY, [-0.5, 0.5], [-config.depth * 0.7, config.depth * 0.7]);

  return (
    /* Layer 1: GSAP ScrollTrigger owns x & opacity on .hero-float-card */
    <div
      data-side={side}
      className={`hero-float-card pointer-events-none absolute z-[3] will-change-transform ${config.className}`}
    >
      {/* Layer 2: GSAP mount intro owns y, opacity & scale on .hero-float-enter */}
      <div className="hero-float-enter">
        {/* Layer 3: Framer Motion owns subtle pointer parallax */}
        <motion.div style={{ x: px, y: py }} className="will-change-transform">
          {/* Layer 4: Entire recessed mini-card shell disappears and reappears */}
          <AnimatePresence mode="wait">
            {entry && card && (
              <motion.div
                key={`${entry.key}-${card.id}`}
                initial={
                  reduce
                    ? { opacity: 0.78 }
                    : { opacity: 0, scale: 0.88, y: 12, filter: "blur(5px)" }
                }
                animate={{
                  opacity: 0.78,
                  scale: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
                }}
                exit={{
                  opacity: 0,
                  scale: 0.88,
                  y: -10,
                  filter: "blur(5px)",
                  transition: { duration: 0.45, ease: [0.4, 0, 1, 1] },
                }}
                className="will-change-transform"
              >
                <motion.div
                  animate={reduce ? undefined : { y: [0, -6, 0] }}
                  transition={{
                    duration: config.floatDuration,
                    delay: config.floatDelay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-[168px] rounded-2xl border border-neutral-200/55 bg-white/65 px-3 py-2.5 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.08)] backdrop-blur-md 2xl:w-[178px]"
                >
                  <div className="h-[84px]">{card.render()}</div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

function ArcOrbit({
  side,
  slots,
  cards,
  initialHoldMs,
  isVisible,
  pointerX,
  pointerY,
}: Props & {
  side: "left" | "right";
  slots: ReadonlyArray<SlotConfig>;
  cards: ReadonlyArray<CardDef>;
  initialHoldMs: number;
  isVisible: boolean;
}) {
  const reduce = Boolean(useReducedMotion());
  const [entries, setEntries] = useState<OrbitEntry[]>(INITIAL_ENTRIES);
  const cursorRef = useRef<{
    entries: OrbitEntry[];
    nextCard: number;
    seq: number;
    pendingSlot: number | null;
  }>({
    entries: INITIAL_ENTRIES,
    nextCard: 2,
    seq: 2,
    pendingSlot: null,
  });

  useEffect(() => {
    if (reduce || !isVisible) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;
    let spawnTimerId: ReturnType<typeof setTimeout> | null = null;

    const spawnPending = () => {
      const cur = cursorRef.current;
      const occupied = cur.entries.map((e) => e.slot);
      const targetSlot =
        cur.pendingSlot !== null && !occupied.includes(cur.pendingSlot)
          ? cur.pendingSlot
          : ([0, 1, 2].find((s) => !occupied.includes(s)) ?? 1);
      const nextEntries = [
        ...cur.entries,
        { slot: targetSlot, cardIdx: cur.nextCard, key: cur.seq },
      ];
      cur.entries = nextEntries;
      cur.nextCard = (cur.nextCard + 1) % cards.length;
      cur.seq += 1;
      cur.pendingSlot = null;
      setEntries(nextEntries);
    };

    const runStep = () => {
      const cur = cursorRef.current;
      const occupied = cur.entries.map((e) => e.slot);
      const vacant = [0, 1, 2].find((s) => !occupied.includes(s)) ?? cur.entries[0]?.slot ?? 1;
      const remaining = cur.entries.slice(1);
      cur.entries = remaining;
      cur.pendingSlot = vacant;
      setEntries(remaining);
      spawnTimerId = setTimeout(spawnPending, EMPTY_GAP_MS);
    };

    // Recover cleanly if user scrolled away during the brief 550ms empty gap
    const recoverTimerId = setTimeout(() => {
      if (cursorRef.current.entries.length < 2) {
        spawnPending();
      }
    }, 120);

    const startTimerId = setTimeout(() => {
      runStep();
      intervalId = setInterval(runStep, ARC_CYCLE_MS);
    }, initialHoldMs);

    return () => {
      clearTimeout(recoverTimerId);
      clearTimeout(startTimerId);
      if (spawnTimerId) clearTimeout(spawnTimerId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [reduce, isVisible, initialHoldMs, cards.length]);

  const activeEntries = reduce ? INITIAL_ENTRIES : entries;

  return (
    <>
      {slots.map((config, slotIdx) => {
        const entry = activeEntries.find((e) => e.slot === slotIdx);
        const card = entry ? cards[entry.cardIdx] : undefined;
        return (
          <OrbitAnchor
            key={`${side}-${slotIdx}`}
            config={config}
            side={side}
            pointerX={pointerX}
            pointerY={pointerY}
            entry={entry}
            card={card}
            reduce={reduce}
          />
        );
      })}
    </>
  );
}

const LEFT_ARC_SLOTS: ReadonlyArray<SlotConfig> = [
  { className: "top-[9%] left-[9%] 2xl:left-[15%]", depth: 13, floatDelay: 0, floatDuration: 7.4 },
  { className: "top-[37%] left-[2.5%] 2xl:left-[6.5%]", depth: 15, floatDelay: 1.1, floatDuration: 8.2 },
  { className: "top-[64%] left-[10%] 2xl:left-[16%]", depth: 11, floatDelay: 2.1, floatDuration: 8.8 },
];

const RIGHT_ARC_SLOTS: ReadonlyArray<SlotConfig> = [
  { className: "top-[9%] right-[9%] 2xl:right-[15%]", depth: 13, floatDelay: 0.6, floatDuration: 7.6 },
  { className: "top-[37%] right-[2.5%] 2xl:right-[6.5%]", depth: 15, floatDelay: 1.6, floatDuration: 8.4 },
  { className: "top-[64%] right-[10%] 2xl:right-[16%]", depth: 10, floatDelay: 2.5, floatDuration: 9.0 },
];

const LEFT_ARC_CARDS: ReadonlyArray<CardDef> = [
  { id: "load", render: () => <LoadProgressionCard /> },
  { id: "posture", render: () => <PostureCard /> },
  { id: "hr", render: () => <HeartRateCard /> },
  { id: "plan", render: () => <CustomPlanCard /> },
  { id: "energy", render: () => <EnergyCard /> },
  { id: "biomech", render: () => <BiomechanicsCard /> },
];

const RIGHT_ARC_CARDS: ReadonlyArray<CardDef> = [
  { id: "goal", render: () => <GoalRingCard /> },
  { id: "lean", render: () => <LeanMassCard /> },
  { id: "coaching", render: () => <CoachingSupportCard /> },
  { id: "consistency", render: () => <ConsistencyCard /> },
  { id: "nutrition", render: () => <NutritionCard /> },
  { id: "longevity", render: () => <LongevityCard /> },
];

/* ------------------------------------------------------------------ */
/* Main ambient layer                                                  */
/* ------------------------------------------------------------------ */

export default function HeroAmbient({ pointerX, pointerY }: Props) {
  const reduce = useReducedMotion();
  const boundsRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const chartShiftX = useTransform(pointerX, [-0.5, 0.5], [-8, 8]);
  const chartShiftY = useTransform(pointerY, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    const el = boundsRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* 1. Architectural lab dot grid + subtle chart guide lines */}
      <div
        ref={boundsRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-70 [background-image:radial-gradient(#d4d4d4_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_25%,transparent_80%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[10%] z-0 flex h-[220px] flex-col justify-between px-6 sm:bottom-[8%] sm:h-[300px] lg:h-[340px]"
      >
        {[0, 1, 2, 3].map((line) => (
          <div
            key={line}
            className="h-px w-full bg-gradient-to-r from-transparent via-neutral-900/[0.05] to-transparent"
          />
        ))}
      </div>

      {/* Soft emerald breathing aura behind the headline */}
      <motion.div
        aria-hidden
        animate={reduce ? undefined : { scale: [1, 1.07, 1], opacity: [0.5, 0.75, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-[42%] z-0 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(16,185,129,0.13),transparent)] blur-2xl sm:h-[520px] sm:w-[820px]"
      />

      {/* 2. Layered ascending background charts (all viewports, softened for foreground focus) */}
      <div
        aria-hidden
        className="hero-charts pointer-events-none absolute inset-x-0 bottom-[10%] z-[1] opacity-75 will-change-transform sm:bottom-[8%]"
      >
        <motion.div style={{ x: chartShiftX, y: chartShiftY }} className="will-change-transform">
          <svg
            viewBox="0 0 1440 360"
            preserveAspectRatio="none"
            className="h-[200px] w-full sm:h-[290px] lg:h-[340px]"
          >
            <defs>
              <linearGradient id="hero-area-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.14" />
                <stop offset="70%" stopColor="#10B981" stopOpacity="0.035" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hero-curve-stroke" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.05" />
                <stop offset="30%" stopColor="#10B981" stopOpacity="0.4" />
                <stop offset="75%" stopColor="#059669" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="hero-bar-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Slender rising progression bars with gentle ongoing wave shimmer */}
            {BG_BARS.map((pct, i) => {
              const step = 1440 / BG_BARS.length;
              const barW = 28;
              const x = i * step + (step - barW) / 2;
              const barH = (pct / 100) * 210;
              const y = 360 - barH;
              return (
                <motion.g
                  key={i}
                  style={{
                    transformOrigin: `${x + barW / 2}px 360px`,
                  }}
                  initial={{ scaleY: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{
                    delay: 0.15 + i * 0.045,
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <motion.rect
                    x={x}
                    y={y}
                    width={barW}
                    height={barH}
                    rx="6"
                    fill="url(#hero-bar-fill)"
                    animate={reduce ? undefined : { opacity: [0.65, 1, 0.65] }}
                    transition={{
                      duration: 2.2,
                      delay: 1.6 + i * 0.12,
                      repeat: Infinity,
                      repeatDelay: 5.5,
                      ease: "easeInOut",
                    }}
                  />
                </motion.g>
              );
            })}

            {/* Secondary dashed baseline / projection curve with gentle flowing dash */}
            <motion.path
              d={BASELINE_CURVE}
              fill="none"
              stroke="rgba(16,185,129,0.3)"
              strokeWidth="1.5"
              strokeDasharray="5 7"
              vectorEffect="non-scaling-stroke"
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={
                reduce
                  ? { opacity: 1 }
                  : { opacity: 1, strokeDashoffset: [0, -24] }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      opacity: { delay: 0.35, duration: 1.2 },
                      strokeDashoffset: { duration: 3.2, repeat: Infinity, ease: "linear" },
                    }
              }
            />

            {/* Primary area fill */}
            <motion.path
              d={`${PRIMARY_CURVE} L 1440 360 L 0 360 Z`}
              fill="url(#hero-area-fill)"
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 1.4, ease: "easeOut" }}
            />

            {/* Primary ascending performance curve */}
            <motion.path
              d={PRIMARY_CURVE}
              fill="none"
              stroke="url(#hero-curve-stroke)"
              strokeWidth="2.2"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.25, duration: 2.3, ease: [0.65, 0, 0.35, 1] }}
            />

            {/* Milestone vertical drop-lines, pulsing ripple halos & crisp dots */}
            {MILESTONES.map((pt, i) => (
              <g key={pt.x}>
                <motion.line
                  x1={pt.x}
                  y1={pt.y}
                  x2={pt.x}
                  y2={360}
                  stroke="rgba(16,185,129,0.2)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                  vectorEffect="non-scaling-stroke"
                  initial={{ opacity: reduce ? 1 : 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 + i * 0.25, duration: 0.6 }}
                />
                {!reduce && (
                  <motion.circle
                    cx={pt.x}
                    cy={pt.y}
                    r="5.5"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
                    initial={{ scale: 1, opacity: 0 }}
                    animate={{ scale: [1, 2.35], opacity: [0.48, 0] }}
                    transition={{
                      delay: 3.2 + i * 1.4,
                      duration: 2.2,
                      repeat: Infinity,
                      repeatDelay: 5.6,
                      ease: "easeOut",
                    }}
                  />
                )}
                <motion.circle
                  cx={pt.x}
                  cy={pt.y}
                  r="4.5"
                  fill="#ffffff"
                  stroke="#059669"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  initial={{ scale: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: 1.15 + i * 0.25,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </g>
            ))}

            {/* Calm travelling beacon along the primary curve */}
            {!reduce && (
              <g>
                <circle r="10" fill="#10B981" fillOpacity="0.18">
                  <animateMotion
                    dur="10s"
                    begin="2.8s"
                    repeatCount="indefinite"
                    path={PRIMARY_CURVE}
                    keyPoints="0;1"
                    keyTimes="0;1"
                    calcMode="spline"
                    keySplines="0.45 0 0.55 1"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.1;0.88;1"
                    dur="10s"
                    begin="2.8s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle r="4" fill="#059669">
                  <animateMotion
                    dur="10s"
                    begin="2.8s"
                    repeatCount="indefinite"
                    path={PRIMARY_CURVE}
                    keyPoints="0;1"
                    keyTimes="0;1"
                    calcMode="spline"
                    keySplines="0.45 0 0.55 1"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.1;0.88;1"
                    dur="10s"
                    begin="2.8s"
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            )}
          </svg>
        </motion.div>
      </div>

      {/* Subtle quiet-zone radial scrim behind headline & CTAs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_56%_52%_at_50%_45%,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.52)_62%,transparent_100%)]"
      />

      {/* 3. Calm orbital benefit cards: 4 active moving across 6 circular anchors */}
      <div aria-hidden className="hidden xl:block">
        <ArcOrbit
          side="left"
          slots={LEFT_ARC_SLOTS}
          cards={LEFT_ARC_CARDS}
          initialHoldMs={3800}
          isVisible={isVisible}
          pointerX={pointerX}
          pointerY={pointerY}
        />

        <ArcOrbit
          side="right"
          slots={RIGHT_ARC_SLOTS}
          cards={RIGHT_ARC_CARDS}
          initialHoldMs={7000}
          isVisible={isVisible}
          pointerX={pointerX}
          pointerY={pointerY}
        />
      </div>
    </>
  );
}
