"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Edit3,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
  ZoomIn,
} from "lucide-react";
import type { PhysicalTransformation } from "@/lib/types";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

interface FramingState {
  posX: number;
  posY: number;
  zoom: number;
}

function PhotoFramingControls({
  label,
  url,
  framing,
  onChange,
  badgeClass,
}: {
  label: string;
  url: string;
  framing: FramingState;
  onChange: (next: FramingState) => void;
  badgeClass: string;
}) {
  if (!url) return null;

  return (
    <div className="space-y-2.5 rounded-2xl border border-neutral-200/80 bg-white p-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
          Inquadratura {label}
        </span>
        <button
          type="button"
          onClick={() => onChange({ posX: 50, posY: 50, zoom: 1 })}
          className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-500 hover:text-black cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Centra
        </button>
      </div>

      {/* Live 3:4 preview identical to the public Before/After card */}
      <div className="relative mx-auto aspect-[3/4] max-h-56 overflow-hidden rounded-xl bg-neutral-200 border border-neutral-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={url}
          alt={`Anteprima ${label}`}
          className="h-full w-full object-cover"
          style={{
            objectPosition: `${framing.posX}% ${framing.posY}%`,
            transform: `scale(${framing.zoom})`,
            transformOrigin: `${framing.posX}% ${framing.posY}%`,
          }}
        />
        <span
          className={`pointer-events-none absolute top-2 left-2 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white ${badgeClass}`}
        >
          {label}
        </span>
      </div>

      <div className="space-y-2 text-[10px] font-semibold text-neutral-600">
        <label className="block">
          <div className="flex items-center justify-between mb-0.5">
            <span className="inline-flex items-center gap-1">
              <ZoomIn className="h-3 w-3" /> Zoom
            </span>
            <span className="font-mono">{framing.zoom.toFixed(2)}×</span>
          </div>
          <input
            type="range"
            min={1}
            max={2.6}
            step={0.05}
            value={framing.zoom}
            onChange={(e) => onChange({ ...framing, zoom: Number(e.target.value) })}
            className="w-full accent-emerald-600 cursor-pointer"
          />
        </label>

        <label className="block">
          <div className="flex items-center justify-between mb-0.5">
            <span>Sinistra ↔ Destra</span>
            <span className="font-mono">{Math.round(framing.posX)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={framing.posX}
            onChange={(e) => onChange({ ...framing, posX: Number(e.target.value) })}
            className="w-full accent-emerald-600 cursor-pointer"
          />
        </label>

        <label className="block">
          <div className="flex items-center justify-between mb-0.5">
            <span>Alto ↕ Basso</span>
            <span className="font-mono">{Math.round(framing.posY)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={framing.posY}
            onChange={(e) => onChange({ ...framing, posY: Number(e.target.value) })}
            className="w-full accent-emerald-600 cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
}

export default function AdminTransformationsPage() {
  const [transformations, setTransformations] = useState<PhysicalTransformation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [beforeImg, setBeforeImg] = useState("");
  const [afterImg, setAfterImg] = useState("");
  const [beforeFrame, setBeforeFrame] = useState<FramingState>({ posX: 50, posY: 50, zoom: 1 });
  const [afterFrame, setAfterFrame] = useState<FramingState>({ posX: 50, posY: 50, zoom: 1 });

  const fetchTransformations = async () => {
    try {
      const res = await fetch("/api/transformations");
      const data = await res.json();
      setTransformations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching transformations:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/transformations")
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setTransformations(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const openNewModal = () => {
    setEditingId(null);
    setBeforeImg("");
    setAfterImg("");
    setBeforeFrame({ posX: 50, posY: 50, zoom: 1 });
    setAfterFrame({ posX: 50, posY: 50, zoom: 1 });
    setIsModalOpen(true);
  };

  const openEditModal = (t: PhysicalTransformation) => {
    setEditingId(t.id);
    setBeforeImg(t.beforeImg);
    setAfterImg(t.afterImg);
    setBeforeFrame({
      posX: t.beforePosX ?? 50,
      posY: t.beforePosY ?? 50,
      zoom: t.beforeZoom ?? 1,
    });
    setAfterFrame({
      posX: t.afterPosX ?? 50,
      posY: t.afterPosY ?? 50,
      zoom: t.afterZoom ?? 1,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!beforeImg || !afterImg) {
      alert("Carica sia la foto Prima sia la foto Dopo.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/transformations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          beforeImg,
          afterImg,
          beforePosX: beforeFrame.posX,
          beforePosY: beforeFrame.posY,
          beforeZoom: beforeFrame.zoom,
          afterPosX: afterFrame.posX,
          afterPosY: afterFrame.posY,
          afterZoom: afterFrame.zoom,
        }),
      });

      if (res.ok) {
        setIsModalOpen(false);
        await fetchTransformations();
      } else {
        const errData = await res.json();
        alert(errData.error || "Errore durante il salvataggio");
      }
    } catch (err) {
      console.error("Error saving transformation:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Sei sicuro di voler eliminare questa coppia Prima / Dopo?")) return;
    const res = await fetch(`/api/transformations?id=${id}`, { method: "DELETE" });
    if (res.ok) await fetchTransformations();
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-neutral-900 transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Torna al Backoffice</span>
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-neutral-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Prima &amp; Dopo
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Cambiamenti Fisici
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Carica solo la foto Prima e la foto Dopo, con zoom e centratura nel riquadro 3:4.
            </p>
          </div>

          <button
            onClick={openNewModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-all shadow-sm self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nuova Coppia Prima / Dopo</span>
          </button>
        </div>

        {loading ? (
          <div className="py-16 text-center text-neutral-400 text-xs">Caricamento...</div>
        ) : transformations.length === 0 ? (
          <div className="bg-white rounded-[32px] p-12 text-center border border-neutral-200 text-neutral-400 text-xs">
            Nessuna trasformazione caricata.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {transformations.map((item, idx) => (
              <div
                key={item.id}
                className="bg-white rounded-[28px] overflow-hidden border border-neutral-200/80 shadow-sm flex flex-col"
              >
                <div className="grid grid-cols-2 gap-[2px] bg-white">
                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.beforeImg}
                      alt={`Prima ${idx + 1}`}
                      className="h-full w-full object-cover"
                      style={{
                        objectPosition: `${item.beforePosX ?? 50}% ${item.beforePosY ?? 50}%`,
                        transform: `scale(${item.beforeZoom ?? 1})`,
                        transformOrigin: `${item.beforePosX ?? 50}% ${item.beforePosY ?? 50}%`,
                      }}
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      Prima
                    </span>
                  </div>
                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.afterImg}
                      alt={`Dopo ${idx + 1}`}
                      className="h-full w-full object-cover"
                      style={{
                        objectPosition: `${item.afterPosX ?? 50}% ${item.afterPosY ?? 50}%`,
                        transform: `scale(${item.afterZoom ?? 1})`,
                        transformOrigin: `${item.afterPosX ?? 50}% ${item.afterPosY ?? 50}%`,
                      }}
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      Dopo
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-[11px] text-neutral-400 font-mono">
                    Coppia #{idx + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditModal(item)}
                      className="p-2 rounded-xl text-neutral-700 hover:bg-neutral-200/70 transition-colors cursor-pointer"
                      title="Modifica foto e inquadratura"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-xl text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Elimina"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-[36px] max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto my-8">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 mb-6">
              <div>
                <h2 className="text-2xl font-black text-neutral-900 font-sans">
                  {editingId ? "Modifica Foto & Inquadratura" : "Nuova Coppia Prima / Dopo"}
                </h2>
                <p className="text-xs text-neutral-500 font-sans">
                  Carica le due immagini e regola zoom e posizione per centrarle nel riquadro.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80">
                  <ImageUploadField
                    label="Foto PRIMA"
                    value={beforeImg}
                    onChange={setBeforeImg}
                    folder="transformations"
                    required
                    previewAspect="portrait"
                  />
                  <PhotoFramingControls
                    label="Prima"
                    url={beforeImg}
                    framing={beforeFrame}
                    onChange={setBeforeFrame}
                    badgeClass="bg-black/70"
                  />
                </div>

                <div className="space-y-4 p-4 rounded-2xl bg-emerald-50/40 border border-emerald-200/70">
                  <ImageUploadField
                    label="Foto DOPO"
                    value={afterImg}
                    onChange={setAfterImg}
                    folder="transformations"
                    required
                    accent="emerald"
                    previewAspect="portrait"
                  />
                  <PhotoFramingControls
                    label="Dopo"
                    url={afterImg}
                    framing={afterFrame}
                    onChange={setAfterFrame}
                    badgeClass="bg-emerald-600/90"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full text-xs font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                >
                  Annulla
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50 transition-all shadow-sm cursor-pointer"
                >
                  {submitting ? "Salvataggio..." : editingId ? "Salva Modifiche" : "Salva Coppia"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
