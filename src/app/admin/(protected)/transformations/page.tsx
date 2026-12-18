"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Sparkles, Trash2, X, Edit3 } from "lucide-react";
import { PhysicalTransformation, TransformationStat } from "@/lib/types";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

export default function AdminTransformationsPage() {
  const [transformations, setTransformations] = useState<PhysicalTransformation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [duration, setDuration] = useState("");
  const [details, setDetails] = useState("");
  const [beforeImg, setBeforeImg] = useState("");
  const [afterImg, setAfterImg] = useState("");
  const [stats, setStats] = useState<TransformationStat[]>([
    { label: "Massa Grassa (BF)", value: "-8.5%", positive: true },
    { label: "Massa Muscolare", value: "+3.2 kg", positive: true },
    { label: "Volume Sovraccarico", value: "+50%", positive: true },
  ]);

  const fetchTransformations = async () => {
    try {
      const res = await fetch("/api/transformations");
      const data = await res.json();
      setTransformations(data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching transformations:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/transformations")
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setTransformations(data || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error fetching transformations:", err);
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const openNewModal = () => {
    setEditingId(null);
    setTitle("");
    setClient("");
    setDuration("");
    setDetails("");
    setBeforeImg("");
    setAfterImg("");
    setStats([
      { label: "Massa Grassa (BF)", value: "-7.0%", positive: true },
      { label: "Massa Muscolare", value: "+2.5 kg", positive: true },
      { label: "Dolore Articolare", value: "Risolto (0/10)", positive: true },
    ]);
    setIsModalOpen(true);
  };

  const openEditModal = (t: PhysicalTransformation) => {
    setEditingId(t.id);
    setTitle(t.title);
    setClient(t.client);
    setDuration(t.duration);
    setDetails(t.details);
    setBeforeImg(t.beforeImg);
    setAfterImg(t.afterImg);
    setStats(t.stats && t.stats.length > 0 ? t.stats : [
      { label: "Massa Grassa (BF)", value: "-5.0%", positive: true },
      { label: "Massa Muscolare", value: "+2.0 kg", positive: true },
    ]);
    setIsModalOpen(true);
  };

  const handleStatChange = (index: number, field: 'label' | 'value', val: string) => {
    const updated = [...stats];
    updated[index][field] = val;
    setStats(updated);
  };

  const addStatRow = () => {
    if (stats.length < 4) {
      setStats([...stats, { label: "Metrica", value: "+0%", positive: true }]);
    }
  };

  const removeStatRow = (index: number) => {
    setStats(stats.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !beforeImg || !afterImg) {
      alert("Compila almeno titolo, foto PRIMA e foto DOPO.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/transformations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          title,
          client: client || "Atleta / Paziente DFD",
          duration: duration || "6 Mesi di Protocollo",
          details,
          beforeImg,
          afterImg,
          stats,
        }),
      });

      if (res.ok) {
        setIsModalOpen(false);
        fetchTransformations();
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
    if (!confirm("Sei sicuro di voler eliminare questa trasformazione?")) return;

    try {
      const res = await fetch(`/api/transformations?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchTransformations();
      }
    } catch (err) {
      console.error("Error deleting transformation:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-neutral-900 transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Torna al Backoffice</span>
          </Link>
        </div>

        {/* Page Title & Add Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-neutral-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Gestione Cambiamenti Fisici
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Trasformazioni & Prima/Dopo
            </h1>
            <p className="text-sm text-neutral-500 mt-1 font-sans">
              Carica e aggiorna i casi studio visualizzati nello slider interattivo Before/After della homepage.
            </p>
          </div>

          <button
            onClick={openNewModal}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-all shadow-md hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Nuova Trasformazione</span>
          </button>
        </div>

        {/* Transformations Grid */}
        {loading ? (
          <div className="text-center py-20 text-neutral-400 font-mono">
            Caricamento trasformazioni in corso...
          </div>
        ) : transformations.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-neutral-200 shadow-sm max-w-xl mx-auto">
            <h3 className="text-lg font-bold text-neutral-900 mb-2">Nessuna trasformazione presente</h3>
            <p className="text-sm text-neutral-500 mb-6 font-sans">
              Aggiungi la prima trasformazione caricando le foto prima e dopo e le metriche percentuali.
            </p>
            <button
              onClick={openNewModal}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              <span>Aggiungi Trasformazione</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {transformations.map((item, idx) => (
              <div
                key={item.id}
                className="bg-white rounded-[32px] border border-neutral-200/90 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  {/* Before / After Dual Thumbnail Preview */}
                  <div className="grid grid-cols-2 gap-2 p-3 bg-neutral-100/70 border-b border-neutral-200">
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-900">
                      <img
                        src={item.beforeImg}
                        alt="Prima"
                        className="w-full h-full object-cover grayscale brightness-90"
                      />
                      <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        PRIMA
                      </div>
                    </div>
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-neutral-900">
                      <img
                        src={item.afterImg}
                        alt="Dopo"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2 bg-emerald-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        DOPO
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-mono">
                        {item.client}
                      </span>
                      <span className="text-xs font-semibold text-neutral-400">
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-neutral-900 mb-2 font-sans">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-500 font-sans leading-relaxed line-clamp-2 mb-4">
                      {item.details}
                    </p>

                    {/* Stats badges */}
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-100">
                      {item.stats?.map((s, sIdx) => (
                        <div
                          key={sIdx}
                          className="bg-neutral-50 border border-neutral-200/80 rounded-xl px-2.5 py-1 text-xs"
                        >
                          <span className="text-neutral-500 text-[10px] uppercase font-bold mr-1.5">
                            {s.label}:
                          </span>
                          <span className="font-extrabold text-neutral-900 font-mono">
                            {s.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="p-4 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-[11px] text-neutral-400 font-mono">
                    ID: #{item.id} • Caso Studio #{idx + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditModal(item)}
                      className="p-2 rounded-xl text-neutral-600 hover:bg-neutral-200/60 transition-colors"
                      title="Modifica caso studio"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-xl text-red-500 hover:bg-red-50 transition-colors"
                      title="Elimina caso studio"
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

      {/* Modal Editor Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-[36px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto my-8">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 mb-6">
              <div>
                <h2 className="text-2xl font-black text-neutral-900 font-sans">
                  {editingId ? "Modifica Trasformazione" : "Aggiungi Trasformazione"}
                </h2>
                <p className="text-xs text-neutral-500 font-sans">
                  Configura immagini prima/dopo, dati del cliente e metriche di risultato.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Titolo Trasformazione *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Es. Ricomposizione Corporea & Riduzione Grasso Viscerale"
                  className="w-full px-4 py-3 rounded-2xl bg-neutral-50 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Cliente & Profilo
                  </label>
                  <input
                    type="text"
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    placeholder="Es. Marco R. (34 anni) • Professionista"
                    className="w-full px-4 py-3 rounded-2xl bg-neutral-50 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Durata Percorso
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="Es. 6 Mesi di Protocollo Scientifico"
                    className="w-full px-4 py-3 rounded-2xl bg-neutral-50 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              {/* Photo Upload directly to Cloudflare R2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-3xl bg-neutral-50 border border-neutral-200/80">
                <ImageUploadField
                  label="Foto PRIMA"
                  value={beforeImg}
                  onChange={setBeforeImg}
                  folder="transformations"
                  required
                  accent="neutral"
                  previewAspect="portrait"
                  grayscalePreview
                />

                <ImageUploadField
                  label="Foto DOPO"
                  value={afterImg}
                  onChange={setAfterImg}
                  folder="transformations"
                  required
                  accent="emerald"
                  previewAspect="portrait"
                />
              </div>

              {/* Details / Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Dettagli Metodologici & Note
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Descrizione della periodizzazione, correzioni posturali o analisi EMG..."
                  className="w-full px-4 py-3 rounded-2xl bg-neutral-50 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              {/* Dynamic Stats Row */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                    Statistiche & Risultati
                  </label>
                  {stats.length < 4 && (
                    <button
                      type="button"
                      onClick={addStatRow}
                      className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Aggiungi metrica</span>
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {stats.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={s.label}
                        onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                        placeholder="Nome metrica (es. Massa Grassa)"
                        className="flex-1 px-3 py-2 rounded-xl bg-neutral-50 border border-neutral-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <input
                        type="text"
                        value={s.value}
                        onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                        placeholder="Valore (es. -8.5%)"
                        className="w-32 px-3 py-2 rounded-xl bg-neutral-50 border border-neutral-200 text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <button
                        type="button"
                        onClick={() => removeStatRow(idx)}
                        className="p-2 text-neutral-400 hover:text-red-500 rounded-lg"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit / Cancel Buttons */}
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 rounded-full border border-neutral-300 text-xs font-bold text-neutral-700 hover:bg-neutral-100 transition-colors"
                >
                  Annulla
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-7 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-all disabled:opacity-50"
                >
                  {submitting ? "Salvataggio..." : editingId ? "Salva Modifiche" : "Crea Trasformazione"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
