/**
 * Link esterno per la prenotazione appuntamenti.
 * Sostituisci il valore di fallback o imposta NEXT_PUBLIC_BOOKING_URL in .env.local / Cloudflare.
 */
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "https://nexgym.eu/p/8NMYY7P4u2nb3MSKOinCFg";

export const IS_BOOKING_CONFIGURED = true;

export interface ColorOption {
  value: string;
  label: string;
  swatch: string;
}

export const ACCENT_COLORS: ColorOption[] = [
  { value: "", label: "Predefinito", swatch: "#10b981" },
  { value: "emerald", label: "Verde Smeraldo", swatch: "#059669" },
  { value: "blue", label: "Blu Accademico", swatch: "#2563eb" },
  { value: "indigo", label: "Indaco", swatch: "#4f46e5" },
  { value: "amber", label: "Ambra", swatch: "#d97706" },
  { value: "rose", label: "Bordeaux / Rosa", swatch: "#e11d48" },
  { value: "teal", label: "Ottanio", swatch: "#0d9488" },
  { value: "slate", label: "Grafite", swatch: "#334155" },
];
