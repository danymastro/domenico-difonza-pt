"use client";

import React, { useRef, useState } from "react";
import { AlertCircle, CheckCircle2, CloudUpload, FileText, Loader2, Trash2 } from "lucide-react";

interface PdfUploadFieldProps {
  label?: string;
  value: string;
  onChange: (url: string) => void;
}

export function PdfUploadField({
  label = "PDF dell'Articolo (opzionale)",
  value,
  onChange,
}: PdfUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadPdf = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "papers");

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Errore durante il caricamento del PDF.");
        return;
      }
      if (data?.url) onChange(data.url);
    } catch {
      setError("Errore di rete durante il caricamento del PDF.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px]">
          {label}
        </label>
        {value && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200/70">
            <CheckCircle2 className="h-3 w-3" />
            PDF allegato
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void uploadPdf(file);
          }}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 cursor-pointer transition-colors"
        >
          {uploading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Caricamento...</span>
            </>
          ) : (
            <>
              <CloudUpload className="h-3.5 w-3.5" />
              <span>Carica PDF</span>
            </>
          )}
        </button>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Oppure incolla URL (/papers/... o https://...)"
          className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-mono text-neutral-700 focus:outline-none focus:border-emerald-500"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-red-50 px-3 py-2 text-red-600 hover:bg-red-100 cursor-pointer"
            title="Rimuovi PDF"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {value && (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 hover:underline"
        >
          <FileText className="h-3.5 w-3.5" />
          <span className="truncate max-w-md">{value}</span>
        </a>
      )}

      {error && (
        <div className="flex items-center gap-1.5 rounded-xl bg-red-50 px-3 py-2 text-[11px] font-semibold text-red-700 border border-red-200/70">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
