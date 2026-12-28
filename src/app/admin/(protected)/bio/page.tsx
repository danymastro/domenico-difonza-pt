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
  Star,
  Trash2,
  X,
} from "lucide-react";
import type {
  AcademicDegree,
  BioLogo,
  BioPillar,
  BioProfile,
  ScientificResearch,
} from "@/lib/types";
import { ColorPickerField } from "@/components/admin/ColorPickerField";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

const PRESET_LOGOS: BioLogo[] = [
  { src: "/logos/unimol.svg", alt: "UniMol" },
  { src: "/logos/columbia.svg", alt: "Columbia University" },
  { src: "/logos/columbia-white.svg", alt: "Columbia (Bianco)" },
  { src: "/logos/awf-warsaw.png", alt: "AWF Warszawa" },
  { src: "/logos/ecss-logo.png", alt: "ECSS" },
  { src: "/logos/ejss.svg", alt: "EJSS" },
  { src: "/logos/sismes-logo.png", alt: "SISMES" },
  { src: "/logos/proben.jpg", alt: "PRO-BEN" },
];

export default function AdminBioPage() {
  const [profile, setProfile] = useState<BioProfile>({
    headline: "",
    shortBio: "",
    extendedBio: "",
    photoUrl: "/studio/hero.jpg",
    badgeLabel: "Biografia & Profilo Accademico",
    pillars: [],
    logos: [],
    updatedAt: "",
  });
  const [timeline, setTimeline] = useState<AcademicDegree[]>([]);
  const [researchList, setResearchList] = useState<ScientificResearch[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingBio, setSavingBio] = useState(false);
  const [bioSaved, setBioSaved] = useState(false);
  const [togglingId, setTogglingId] = useState<number | null>(null);

  // Timeline form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [institution, setInstitution] = useState("");
  const [period, setPeriod] = useState("");
  const [badge, setBadge] = useState("");
  const [grade, setGrade] = useState("");
  const [description, setDescription] = useState("");
  const [highlight, setHighlight] = useState(false);
  const [color, setColor] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [savingItem, setSavingItem] = useState(false);

  // Helper to add logo to Bio Hero
  const [newLogoSrc, setNewLogoSrc] = useState("");
  const [newLogoAlt, setNewLogoAlt] = useState("");

  const loadData = async () => {
    try {
      const [bioRes, resRes] = await Promise.all([
        fetch("/api/bio"),
        fetch("/api/research"),
      ]);
      const data = await bioRes.json();
      const resData = await resRes.json();
      if (data.profile) setProfile(data.profile);
      if (Array.isArray(data.timeline)) setTimeline(data.timeline);
      if (Array.isArray(resData)) setResearchList(resData);
    } catch (err) {
      console.error("Errore caricamento bio:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/bio").then((r) => r.json()),
      fetch("/api/research").then((r) => r.json()),
    ])
      .then(([data, resData]) => {
        if (!active) return;
        if (data.profile) setProfile(data.profile);
        if (Array.isArray(data.timeline)) setTimeline(data.timeline);
        if (Array.isArray(resData)) setResearchList(resData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Errore caricamento bio:", err);
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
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
          photoUrl: profile.photoUrl,
          badgeLabel: profile.badgeLabel,
          pillars: profile.pillars ?? [],
          logos: profile.logos ?? [],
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

  const updatePillar = (idx: number, field: keyof BioPillar, val: string) => {
    const next = [...(profile.pillars ?? [])];
    next[idx] = { ...next[idx], [field]: val };
    setProfile({ ...profile, pillars: next });
  };

  const addPillar = () => {
    setProfile({
      ...profile,
      pillars: [...(profile.pillars ?? []), { label: "Etichetta", value: "Valore" }],
    });
  };

  const removePillar = (idx: number) => {
    setProfile({
      ...profile,
      pillars: (profile.pillars ?? []).filter((_, i) => i !== idx),
    });
  };

  const addHeroLogo = (logo: BioLogo) => {
    if (!logo.src.trim()) return;
    setProfile({
      ...profile,
      logos: [...(profile.logos ?? []), { src: logo.src.trim(), alt: logo.alt.trim() || "Logo" }],
    });
  };

  const removeHeroLogo = (idx: number) => {
    setProfile({
      ...profile,
      logos: (profile.logos ?? []).filter((_, i) => i !== idx),
    });
  };

  const featuredCount = researchList.filter((r) => r.isFeatured).length;

  const handleToggleFeatured = async (item: ScientificResearch) => {
    const nextVal = !item.isFeatured;
    if (nextVal && featuredCount >= 5) {
      alert("Puoi selezionare al massimo 5 articoli in evidenza per la cartella Research Papers.");
      return;
    }
    setTogglingId(item.id);
    try {
      const res = await fetch("/api/research", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, isFeatured: nextVal }),
      });
      if (res.ok) {
        await loadData();
      }
    } finally {
      setTogglingId(null);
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
    setColor("");
    setLogoUrl("");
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
    setColor(item.color || "");
    setLogoUrl(item.logoUrl || "");
    document.getElementById("timeline-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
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
        color,
        logoUrl,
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
            <span>Gestione Biografia, Loghi &amp; Top 5</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            Biografia &amp; Timeline Accademica
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Modifica completamente la sezione Biografia (/bio), la foto, i box, i loghi universitari, le tappe della timeline e i Top 5 articoli in evidenza.
          </p>
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl p-10 text-center text-sm text-neutral-400 border border-neutral-200/80">
            Caricamento dati...
          </div>
        ) : (
          <div className="space-y-10">
            {/* 1. Full Bio Hero Editor */}
            <form
              onSubmit={handleSaveProfile}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-6"
            >
              <div className="flex items-center justify-between gap-4 border-b border-neutral-100 pb-4">
                <h2 className="text-lg font-extrabold text-[#111111]">
                  Sezione Principale Biografia (/bio)
                </h2>
                {bioSaved && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Salvato!
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Badge in alto
                  </label>
                  <input
                    type="text"
                    value={profile.badgeLabel || ""}
                    onChange={(e) => setProfile({ ...profile, badgeLabel: e.target.value })}
                    placeholder="Biografia & Profilo Accademico"
                    className="w-full px-4 py-2.5 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                    Titolo / Nome Principale
                  </label>
                  <input
                    type="text"
                    value={profile.headline}
                    onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Bio Breve (sotto il titolo)
                </label>
                <textarea
                  rows={2}
                  value={profile.shortBio}
                  onChange={(e) => setProfile({ ...profile, shortBio: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
                />
              </div>

              {/* Portrait Upload */}
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80">
                <ImageUploadField
                  label="Foto Ritratto Biografia"
                  value={profile.photoUrl || ""}
                  onChange={(url) => setProfile({ ...profile, photoUrl: url })}
                  folder="uploads"
                  previewAspect="portrait"
                />
              </div>

              {/* 4 Credentials Pillars */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Box Credenziali (sotto la bio)
                  </label>
                  <button
                    type="button"
                    onClick={addPillar}
                    className="inline-flex items-center gap-1 rounded-full bg-neutral-100 hover:bg-neutral-200 px-3 py-1 text-[11px] font-bold text-neutral-700 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    Aggiungi box
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(profile.pillars ?? []).map((p, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 p-3"
                    >
                      <div className="flex-1 grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={p.label}
                          onChange={(e) => updatePillar(idx, "label", e.target.value)}
                          placeholder="Etichetta"
                          className="rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium"
                        />
                        <input
                          type="text"
                          value={p.value}
                          onChange={(e) => updatePillar(idx, "value", e.target.value)}
                          placeholder="Valore"
                          className="rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-bold"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removePillar(idx)}
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                        title="Rimuovi box"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Logos Manager */}
              <div className="space-y-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Loghi Universitari nella Hero Biografia
                </label>

                <div className="flex flex-wrap gap-2">
                  {(profile.logos ?? []).map((l, idx) => (
                    <div
                      key={`${l.src}-${idx}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={l.src} alt={l.alt} className="h-6 w-auto max-w-[70px] object-contain" />
                      <span className="font-semibold text-neutral-700">{l.alt}</span>
                      <button
                        type="button"
                        onClick={() => removeHeroLogo(idx)}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                        title="Rimuovi logo"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Quick preset logos */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 mr-1">
                    Aggiungi rapido:
                  </span>
                  {PRESET_LOGOS.map((preset) => (
                    <button
                      key={preset.src}
                      type="button"
                      onClick={() => addHeroLogo(preset)}
                      className="rounded-full border border-neutral-200 bg-white hover:border-emerald-400 hover:bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-neutral-600 cursor-pointer transition-colors"
                    >
                      + {preset.alt}
                    </button>
                  ))}
                </div>

                {/* Custom logo upload / URL */}
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2 pt-2">
                  <input
                    type="text"
                    value={newLogoAlt}
                    onChange={(e) => setNewLogoAlt(e.target.value)}
                    placeholder="Nome ente (es. UniMol)"
                    className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newLogoSrc}
                    onChange={(e) => setNewLogoSrc(e.target.value)}
                    placeholder="URL logo (/logos/... o https://...)"
                    className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newLogoSrc.trim()) return;
                      addHeroLogo({ src: newLogoSrc, alt: newLogoAlt || "Logo" });
                      setNewLogoSrc("");
                      setNewLogoAlt("");
                    }}
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-neutral-900 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Aggiungi
                  </button>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={savingBio}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] hover:bg-emerald-700 text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{savingBio ? "Salvataggio..." : "Salva Sezione Biografia"}</span>
                </button>
              </div>
            </form>

            {/* 2. Top 5 Featured Research Papers selector right inside /admin/bio too */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-[#111111]">
                    Top 5 Articoli in Evidenza ({featuredCount}/5)
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Clicca la stella per scegliere quali 5 pubblicazioni compaiono nella cartella &quot;Research Papers&quot;.
                  </p>
                </div>
                <Link
                  href="/admin/research"
                  className="text-xs font-bold text-emerald-700 hover:underline"
                >
                  Vai alla gestione completa paper →
                </Link>
              </div>

              <div className="divide-y divide-neutral-100">
                {researchList.map((paper) => (
                  <div key={paper.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-neutral-900 truncate">
                        {paper.title}
                      </p>
                      <p className="text-[11px] font-mono text-neutral-400">
                        {paper.journal} · {paper.year}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={togglingId === paper.id}
                      onClick={() => handleToggleFeatured(paper)}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all cursor-pointer disabled:opacity-50 ${
                        paper.isFeatured
                          ? "border-amber-300 bg-amber-50 text-amber-500"
                          : "border-neutral-200 bg-white text-neutral-300 hover:border-amber-300 hover:text-amber-400"
                      }`}
                      title={paper.isFeatured ? "Rimuovi dai Top 5" : "Aggiungi ai Top 5"}
                    >
                      <Star className={`h-4 w-4 ${paper.isFeatured ? "fill-amber-400" : ""}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Timeline Item Form */}
            <form
              id="timeline-form"
              onSubmit={handleSaveTimelineItem}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-5 scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-extrabold text-[#111111]">
                  {editingId ? "Modifica Tappa Timeline" : "Aggiungi Tappa alla Timeline"}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetItemForm}
                    className="inline-flex items-center gap-1 text-xs font-bold text-neutral-500 hover:text-neutral-900 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    Annulla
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
                    Istituzione / Ateneo *
                  </label>
                  <input
                    type="text"
                    required
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="Es. Università degli Studi del Molise"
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

              {/* Logo per tappa della timeline */}
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-3">
                <ImageUploadField
                  label="Logo Tappa (opzionale — carica o incolla URL)"
                  value={logoUrl}
                  onChange={setLogoUrl}
                  folder="uploads"
                  previewAspect="landscape"
                />
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 mr-1">
                    Loghi pronti:
                  </span>
                  {PRESET_LOGOS.map((preset) => (
                    <button
                      key={preset.src}
                      type="button"
                      onClick={() => setLogoUrl(preset.src)}
                      className={`rounded-full border px-2.5 py-1 text-[10px] font-bold cursor-pointer transition-colors ${
                        logoUrl === preset.src
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-neutral-200 bg-white text-neutral-600 hover:border-emerald-400"
                      }`}
                    >
                      {preset.alt}
                    </button>
                  ))}
                </div>
              </div>

              <ColorPickerField label="Colore tappa (opzionale)" value={color} onChange={setColor} />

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

            {/* 4. Timeline List */}
            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-[#111111]">
                Tappe Attuali ({timeline.length})
              </h2>
              {timeline.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 border border-neutral-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    {item.logoUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.logoUrl}
                        alt={item.institution}
                        className="h-10 w-14 shrink-0 rounded-lg border border-neutral-100 bg-neutral-50 object-contain p-1"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                          {item.period}
                        </span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                          {item.badge}
                        </span>
                        {item.grade && (
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60">
                            {item.grade}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-extrabold text-[#111111]">{item.title}</h3>
                      <p className="text-xs font-semibold text-neutral-500">{item.institution}</p>
                      <p className="text-xs text-neutral-600 mt-1 line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditItem(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-neutral-800 transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Modifica
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(item.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-red-50 hover:bg-red-100 text-xs font-bold text-red-700 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Elimina
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
