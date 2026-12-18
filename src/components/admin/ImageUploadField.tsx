"use client";

import React, { useRef, useState } from "react";
import { CloudUpload, Loader2, Trash2, CheckCircle2, AlertCircle } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: "transformations" | "blog" | "uploads";
  required?: boolean;
  accent?: "neutral" | "emerald";
  previewAspect?: "portrait" | "landscape";
  grayscalePreview?: boolean;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  folder,
  required = false,
  accent = "neutral",
  previewAspect = "portrait",
  grayscalePreview = false,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFile = async (file: File) => {
    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Errore durante il caricamento su R2.");
        return;
      }

      if (data?.url) {
        onChange(data.url);
      }
    } catch (err) {
      console.error("Upload failed:", err);
      setError("Errore di rete durante il caricamento.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) void uploadFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void uploadFile(file);
  };

  const isEmerald = accent === "emerald";
  const isR2Url = value.startsWith("/api/media/") || value.includes("r2.dev");

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          className={`block text-xs font-bold uppercase tracking-wider ${
            isEmerald ? "text-emerald-800" : "text-neutral-800"
          }`}
        >
          {label} {required && "*"}
        </label>
        {isR2Url && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200/70">
            <CheckCircle2 className="h-3 w-3" />
            Cloudflare R2
          </span>
        )}
      </div>

      {/* Drag & Drop / File Picker Area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-4 text-center transition-all ${
          dragActive
            ? "border-emerald-500 bg-emerald-50/70"
            : isEmerald
              ? "border-emerald-300/80 bg-white hover:border-emerald-500 hover:bg-emerald-50/30"
              : "border-neutral-300 bg-white hover:border-neutral-400 hover:bg-neutral-50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
          onChange={handleFileChange}
          className="hidden"
        />

        {uploading ? (
          <div className="flex flex-col items-center gap-1.5 py-2 text-emerald-700">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-xs font-bold">Caricamento su Cloudflare R2...</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1 py-1">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full ${
                isEmerald ? "bg-emerald-50 text-emerald-700" : "bg-neutral-100 text-neutral-700"
              }`}
            >
              <CloudUpload className="h-4 w-4" />
            </div>
            <p className="text-xs font-bold text-neutral-800">
              Trascina un&apos;immagine o clicca per caricare
            </p>
            <p className="text-[10px] text-neutral-400">
              JPG, PNG, WebP o AVIF • max 10 MB • salvata su R2
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-1.5 rounded-xl bg-red-50 px-3 py-2 text-[11px] font-semibold text-red-700 border border-red-200/70">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Optional direct URL input fallback */}
      <input
        type="text"
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Oppure incolla URL diretto (/api/media/... o https://...)"
        className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs text-neutral-700 focus:outline-none focus:ring-2 focus:ring-emerald-600"
      />

      {/* Live Preview */}
      {value && (
        <div
          className={`relative overflow-hidden rounded-2xl border bg-neutral-900 ${
            isEmerald ? "border-emerald-400" : "border-neutral-300"
          } ${previewAspect === "landscape" ? "aspect-[16/9] max-h-40" : "aspect-[4/5] max-h-40"}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={`Anteprima ${label}`}
            className={`h-full w-full object-cover ${grayscalePreview ? "grayscale" : ""}`}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChange("");
            }}
            title="Rimuovi immagine"
            className="absolute right-2 top-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
