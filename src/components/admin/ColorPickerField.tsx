"use client";

import React from "react";
import { ACCENT_COLORS } from "@/lib/constants";

interface ColorPickerFieldProps {
  label?: string;
  value: string;
  onChange: (color: string) => void;
}

export function ColorPickerField({
  label = "Colore (opzionale)",
  value,
  onChange,
}: ColorPickerFieldProps) {
  return (
    <div>
      <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1.5">
        {label}
      </label>
      <div className="flex flex-wrap items-center gap-2">
        {ACCENT_COLORS.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value || "default"}
              type="button"
              onClick={() => onChange(opt.value)}
              title={opt.label}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold transition-all cursor-pointer ${
                active
                  ? "border-neutral-900 bg-neutral-900 text-white shadow-xs"
                  : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/10"
                style={{ backgroundColor: opt.swatch }}
              />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
