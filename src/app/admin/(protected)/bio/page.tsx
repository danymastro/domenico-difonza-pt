"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { AcademicDegree, BioProfile } from "@/lib/types";

export default function AdminBioPage() {
  const [profile, setProfile] = useState<BioProfile>({
    headline: "",
    shortBio: "",
    extendedBio: "",
    updatedAt: "",
  });
  const [timeline, setTimeline] = useState<AcademicDegree[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingBio, setSavingBio] = useState(false);
  const [bioSaved, setBioSaved] = useState(false);

  // Timeline form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [institution, setInstitution] = useState("");
  const [period, setPeriod] = useState("");
  const [badge, setBadge] = useState("");
  const [grade, setGrade] = useState("");
  const [description, setDescription] = useState("");
  const [highlight, setHighlight] = useState(false);
  const [savingItem, setSavingItem] = useState(false);

  const loadData = async () => {
    try {
      const res = await fetch("/api/bio");
      const data = await res.json();
      if (data.profile) setProfile(data.profile);
      if (Array.isArray(data.timeline)) setTimeline(data.timeline);
    } catch (err) {
      console.error("Errore caricamento bio:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingBio(true);
    setBioSaved(false);
    try {
      const res = await fetch("/api/bio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          headline: profile.headline,
          shortBio: profile.shortBio,
          extendedBio: profile.extendedBio,
        }),
      });
      if (res.ok) {
        const updated = await res.json();
        setProfile(updated);
        setBioSaved(true);
        setTimeout(() => setBioSaved(false), 3000);
      }
    } finally {
      setSavingBio(false);
    }
  };

  const resetItemForm = () => {
    setEditingId(null);
    setTitle("");
    setInstitution("");
    setPeriod("");
    setBadge("");
    setGrade("");
    setDescription("");
    setHighlight(false);
  };

  const startEditItem = (item: AcademicDegree) => {
    setEditingId(item.id);
    setTitle(item.title);
    setInstitution(item.institution);
    setPeriod(item.period);
    setBadge(item.badge);
    setGrade(item.grade || "");
    setDescription(item.description);
    setHighlight(Boolean(item.highlight));
    window.scrollTo({ top: 380, behavior: "smooth" });
  };

  const handleSaveTimelineItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingItem(true);
    try {
      const payload = {
        id: editingId ?? undefined,
        title,
        institution,
        period,
        badge: badge || period,
        grade: grade || undefined,
        description,
        highlight,
      };
      const res = await fetch("/api/bio", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        resetItemForm();
        await loadData();
      }
    } finally {
      setSavingItem(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm("Eliminare questa tappa dalla timeline accademica?")) return;
    const res = await fetch(`/api/bio?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      if (editingId === id) resetItemForm();
      await loadData();
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-[#111111] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Torna alla Dashboard</span>
        </Link>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2 border border-emerald-200/70">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Gestione Biografia &amp; Timeline</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            Bio &amp; Percorso Accademico
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Modifica il testo della biografia principale e le tappe della timeline visibili su{" "}
            <Link href="/bio" className="underline text-emerald-700 font-semibold">
              /bio
            </Link>
            .
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center text-neutral-400 font-medium">Caricamento...</div>
        ) : (
          <div className="space-y-10">
            {/* 1. Bio Profile Form */}
            <form
              onSubmit={handleSaveProfile}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-5"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-extrabold text-[#111111]">Biografia Principale</h2>
                {bioSaved && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Salvata su Cloudflare D1
                  </span>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Titolo / Nome
                </label>
                <input
                  type="text"
                  required
                  value={profile.headline}
                  onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Bio Principale (in evidenza)
                </label>
                <textarea
                  rows={3}
                  required
                  value={profile.shortBio}
                  onChange={(e) => setProfile({ ...profile, shortBio: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Approfondimento (opzionale)
                </label>
                <textarea
                  rows={3}
                  value={profile.extendedBio}
                  onChange={(e) => setProfile({ ...profile, extendedBio: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingBio}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] hover:bg-emerald-700 text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{savingBio ? "Salvataggio..." : "Salva Biografia"}</span>
                </button>
              </div>
            </form>

            {/* 2. Timeline Add / Edit Form */}
            <form
              onSubmit={handleSaveTimelineItem}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-5"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-extrabold text-[#111111]">
                  {editingId ? "Modifica Tappa Timeline" : "Aggiungi Tappa alla Timeline"}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetItemForm}
                    className="inline-flex items-center gap-1 text-xs font-bold text-neutral-500 hover:text-neutral-900 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    Annulla modifica
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Titolo *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Es. Dottorato di Ricerca in Medicina Traslazionale"
                    className="w-full px-4 py-2.5 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Istituzione / Università *
                  </label>
                  <input
                    type="text"
                    required
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="Es. Columbia University (New York City, USA)"
                    className="w-full px-4 py-2.5 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Periodo *
                  </label>
                  <input
                    type="text"
                    required
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    placeholder="Es. 2024 – In corso"
                    className="w-full px-4 py-2.5 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Badge
                  </label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="Es. Dottorato di Ricerca"
                    className="w-full px-4 py-2.5 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Voto / Encomio (opzionale)
                  </label>
                  <input
                    type="text"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    placeholder="Es. 110/110 con Lode"
                    className="w-full px-4 py-2.5 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Descrizione
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Descrizione sintetica del titolo o dell'esperienza di ricerca..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={highlight}
                    onChange={(e) => setHighlight(e.target.checked)}
                    className="rounded border-neutral-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Metti in evidenza nella timeline</span>
                </label>

                <button
                  type="submit"
                  disabled={savingItem}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {editingId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>
                    {savingItem
                      ? "Salvataggio..."
                      : editingId
                        ? "Aggiorna Tappa"
                        : "Aggiungi alla Timeline"}
                  </span>
                </button>
              </div>
            </form>

            {/* 3. Timeline List */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm">
              <h2 className="text-xl font-extrabold text-[#111111] mb-5">
                Tappe Attuali ({timeline.length})
              </h2>
              <div className="space-y-4">
                {timeline.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl border border-neutral-200/80 bg-[#FAFAFA] flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white border border-neutral-200 text-neutral-700">
                          {item.period}
                        </span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                          {item.grade || item.badge}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-[#111111]">{item.title}</h3>
                      <p className="text-xs font-semibold text-neutral-500">{item.institution}</p>
                      <p className="text-xs text-neutral-600 leading-relaxed pt-1">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditItem(item)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-neutral-200 text-xs font-bold text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Modifica
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-red-50 border border-red-200 text-xs font-bold text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Elimina
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
