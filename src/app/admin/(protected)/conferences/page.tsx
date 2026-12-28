"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Award, Globe, MapPin, Pencil, Plus, Trash2, X } from "lucide-react";
import type { ConferencePresentation } from "@/lib/types";
import { ColorPickerField } from "@/components/admin/ColorPickerField";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

const PRESET_CONF_LOGOS = [
  { src: "/logos/ecss-logo.png", alt: "ECSS" },
  { src: "/logos/sismes-logo.png", alt: "SISMES" },
  { src: "/logos/proben.jpg", alt: "PRO-BEN" },
  { src: "/logos/unimol.svg", alt: "UniMol" },
  { src: "/logos/columbia.svg", alt: "Columbia" },
  { src: "/logos/awf-warsaw.png", alt: "AWF Varsavia" },
];

const CONF_TYPES: ConferencePresentation["type"][] = [
  "Presentazione Orale",
  "Presentazione Poster",
  "Invited Speaker",
];

export default function AdminConferencesPage() {
  const [items, setItems] = useState<ConferencePresentation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [event, setEvent] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [authors, setAuthors] = useState("Domenico Di Fonza");
  const [type, setType] = useState<ConferencePresentation["type"]>("Presentazione Poster");
  const [international, setInternational] = useState(false);
  const [color, setColor] = useState("");
  const [logoUrl, setLogoUrl] = useState("");

  const fetchItems = async () => {
    try {
      const res = await fetch("/api/conferences");
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Errore caricamento congressi:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/conferences")
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setItems(Array.isArray(data) ? data : []);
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

  const resetForm = () => {
    setEditingId(null);
    setEvent("");
    setLocation("");
    setDate("");
    setTitle("");
    setTopic("");
    setAuthors("Domenico Di Fonza");
    setType("Presentazione Poster");
    setInternational(false);
    setColor("");
    setLogoUrl("");
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (c: ConferencePresentation) => {
    setEditingId(c.id);
    setEvent(c.event || "");
    setLocation(c.location || "");
    setDate(c.date || "");
    setTitle(c.title || "");
    setTopic(c.topic || "");
    setAuthors(c.authors || "Domenico Di Fonza");
    setType(c.type || "Presentazione Poster");
    setInternational(Boolean(c.international));
    setColor(c.color || "");
    setLogoUrl(c.logoUrl || "");
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!event.trim() || !location.trim() || !date.trim()) {
      alert("Compila nome congresso, luogo e data.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/conferences", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(editingId ? { id: editingId } : {}),
          event,
          location,
          edition: `${event} · ${location}`,
          date,
          title: title || event,
          topic: topic || event,
          authors: authors || "Domenico Di Fonza",
          badge: date,
          type,
          international,
          color,
          logoUrl,
        }),
      });

      if (res.ok) {
        setIsModalOpen(false);
        resetForm();
        await fetchItems();
      } else {
        const err = await res.json();
        alert(err.error || "Errore nel salvataggio del congresso");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Eliminare questo congresso dalla timeline?")) return;
    const res = await fetch(`/api/conferences?id=${id}`, { method: "DELETE" });
    if (res.ok) await fetchItems();
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Torna alla Dashboard Admin</span>
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2 border border-emerald-200/70">
              <Award className="w-3.5 h-3.5" />
              <span>Gestione Congressi</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">
              Congressi &amp; Conferenze
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500">
              Inserisci, modifica ed elimina i congressi: la timeline nella pagina Pubblicazioni si aggiorna in automatico.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-all shadow-sm self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Nuovo Congresso</span>
          </button>
        </div>

        <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-neutral-200/80 shadow-sm overflow-hidden">
          {loading ? (
            <div className="py-12 text-center text-neutral-400 text-xs">Caricamento congressi...</div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 text-xs">
              Nessun congresso presente. Aggiungine uno nuovo!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-100 text-neutral-400 uppercase font-mono text-[10px]">
                    <th className="pb-3">Congresso</th>
                    <th className="pb-3">Luogo</th>
                    <th className="pb-3">Data</th>
                    <th className="pb-3">Tipo</th>
                    <th className="pb-3 text-right">Azioni</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {items.map((c) => (
                    <tr key={c.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-2.5 font-bold text-neutral-900">
                          {c.logoUrl && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={c.logoUrl}
                              alt={c.event}
                              className="h-6 w-10 shrink-0 rounded border border-neutral-100 bg-white object-contain p-0.5"
                            />
                          )}
                          {c.international && <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                          <span>{c.event}</span>
                        </div>
                        {c.title && c.title !== c.event && (
                          <div className="text-[11px] text-neutral-400 line-clamp-1">{c.title}</div>
                        )}
                      </td>
                      <td className="py-4 whitespace-nowrap text-neutral-600">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-neutral-400" />
                          {c.location}
                        </span>
                      </td>
                      <td className="py-4 whitespace-nowrap font-mono text-[11px] text-neutral-600">
                        {c.date}
                      </td>
                      <td className="py-4 whitespace-nowrap">
                        <span className="bg-neutral-100 text-neutral-700 px-2.5 py-1 rounded-full text-[10px] font-bold">
                          {c.type}
                        </span>
                      </td>
                      <td className="py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(c)}
                            className="w-8 h-8 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 flex items-center justify-center transition-colors cursor-pointer"
                            title="Modifica congresso"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(c.id)}
                            className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center transition-colors cursor-pointer"
                            title="Elimina congresso"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-[32px] max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-neutral-200 my-8">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-100">
                <h3 className="text-xl font-bold text-neutral-900">
                  {editingId ? "Modifica Congresso" : "Nuovo Congresso"}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                  }}
                  className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-500 hover:text-black flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Nome Congresso *
                  </label>
                  <input
                    type="text"
                    required
                    value={event}
                    onChange={(e) => setEvent(e.target.value)}
                    placeholder="Es: ECSS Rimini 2025"
                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-medium focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                      Luogo *
                    </label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Es: Rimini, Italia"
                      className="w-full px-3 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                      Data *
                    </label>
                    <input
                      type="text"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="Es: Luglio 2025"
                      className="w-full px-3 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                      Tipo Partecipazione
                    </label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as ConferencePresentation["type"])}
                      className="w-full px-3 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-medium"
                    >
                      {CONF_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={international}
                        onChange={(e) => setInternational(e.target.checked)}
                        className="h-4 w-4 rounded border-neutral-300 text-emerald-600"
                      />
                      <span>Congresso internazionale</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Titolo Intervento (opzionale)
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Titolo della presentazione o del poster"
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Ambito Scientifico (opzionale)
                  </label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Es: Biomeccanica & Elettromiografia"
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Autori
                  </label>
                  <input
                    type="text"
                    value={authors}
                    onChange={(e) => setAuthors(e.target.value)}
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                  />
                </div>

                <ColorPickerField value={color} onChange={setColor} />

                <div className="space-y-2 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-3.5">
                  <ImageUploadField
                    label="Logo Congresso / Progetto (opzionale)"
                    value={logoUrl}
                    onChange={setLogoUrl}
                    folder="uploads"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {PRESET_CONF_LOGOS.map((preset) => (
                      <button
                        key={preset.src}
                        type="button"
                        onClick={() => setLogoUrl(preset.src)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold transition-colors cursor-pointer ${
                          logoUrl === preset.src
                            ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                            : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={preset.src} alt={preset.alt} className="h-3.5 w-3.5 object-contain" />
                        <span>{preset.alt}</span>
                      </button>
                    ))}
                    {logoUrl && (
                      <button
                        type="button"
                        onClick={() => setLogoUrl("")}
                        className="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-600 hover:bg-red-100 cursor-pointer"
                      >
                        Rimuovi logo
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      resetForm();
                    }}
                    className="px-5 py-2.5 rounded-full text-xs font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                  >
                    Annulla
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 disabled:opacity-50 transition-all shadow-sm cursor-pointer"
                  >
                    {submitting ? "Salvataggio..." : editingId ? "Salva Modifiche" : "Salva Congresso"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
