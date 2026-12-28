"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, FileText, Pencil, Plus, Star, Trash2, X } from "lucide-react";
import { ScientificResearch } from "@/lib/types";
import { ColorPickerField } from "@/components/admin/ColorPickerField";
import { PdfUploadField } from "@/components/admin/PdfUploadField";

const RESEARCH_CATEGORIES = [
  "Biomeccanica & EMG",
  "Fisiologia dell'Esercizio",
  "Performance & Salute",
  "Riabilitazione Motoria",
];

export default function AdminResearchPage() {
  const [researchList, setResearchList] = useState<ScientificResearch[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("Biomeccanica & EMG");
  const [journal, setJournal] = useState("Journal of Strength & Conditioning Research");
  const [year, setYear] = useState(2024);
  const [doi, setDoi] = useState("");
  const [authors, setAuthors] = useState("Domenico Di Fonza");
  const [abstract, setAbstract] = useState("");
  const [keyFindings, setKeyFindings] = useState("");
  const [fullContent, setFullContent] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [color, setColor] = useState("");
  const [togglingId, setTogglingId] = useState<number | null>(null);

  const fetchResearch = async () => {
    try {
      const res = await fetch("/api/research");
      const data = await res.json();
      setResearchList(data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching research:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/research")
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setResearchList(data || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error fetching research:", err);
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setCategory("Biomeccanica & EMG");
    setJournal("Journal of Strength & Conditioning Research");
    setYear(2024);
    setDoi("");
    setAuthors("Domenico Di Fonza");
    setAbstract("");
    setKeyFindings("");
    setFullContent("");
    setPdfUrl("");
    setIsFeatured(false);
    setColor("");
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (item: ScientificResearch) => {
    setEditingId(item.id);
    setTitle(item.title);
    setSlug(item.slug);
    setCategory(item.category || "Biomeccanica & EMG");
    setJournal(item.journal || "");
    setYear(item.year ?? new Date().getFullYear());
    setDoi(item.doi || "");
    setAuthors(item.authors || "Domenico Di Fonza");
    setAbstract(item.abstract || "");
    setKeyFindings(item.keyFindings || "");
    setFullContent(item.fullContent || "");
    setPdfUrl(item.pdfUrl || "");
    setIsFeatured(Boolean(item.isFeatured));
    setColor(item.color || "");
    setIsModalOpen(true);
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
        await fetchResearch();
      } else {
        const err = await res.json();
        alert(err.error || "Errore nell'aggiornamento.");
      }
    } finally {
      setTogglingId(null);
    }
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editingId) {
      const autoSlug = val
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      setSlug(autoSlug);
    }
  };

  const handleSavePaper = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !abstract.trim()) {
      alert("Compila almeno titolo e abstract dello studio.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/research", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(editingId ? { id: editingId } : {}),
          title,
          slug,
          category,
          journal,
          year: Number(year),
          doi: doi || (editingId ? "" : `doi: 10.3390/dfd.${year || 2024}`),
          authors: authors || "Domenico Di Fonza",
          abstract,
          keyFindings,
          fullContent,
          pdfUrl,
          isFeatured,
          color,
        }),
      });

      if (res.ok) {
        closeModal();
        fetchResearch();
      } else {
        const errData = await res.json();
        alert(errData.error || "Errore nel salvataggio della pubblicazione");
      }
    } catch (err) {
      console.error("Error saving research paper:", err);
      alert("Errore di rete durante il salvataggio della pubblicazione.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePaper = async (id: number) => {
    if (!confirm("Sei sicuro di voler eliminare questa pubblicazione?")) return;

    try {
      const res = await fetch(`/api/research?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchResearch();
      }
    } catch (err) {
      console.error("Error deleting paper:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation & Header */}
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
            <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">
              Gestione Paper & Ricerche Scientifiche
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500">
              Registra e gestisci gli studi clinici. Usa la stella per scegliere i{" "}
              <strong className="text-neutral-800">{featuredCount}/5</strong> articoli nella cartella &quot;Research Papers&quot;.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-all shadow-sm self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Nuovo Paper</span>
          </button>
        </div>

        {/* Research Table */}
        <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-neutral-200/80 shadow-sm overflow-hidden">
          {loading ? (
            <div className="py-12 text-center text-neutral-400 text-xs">Caricamento pubblicazioni...</div>
          ) : researchList.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 text-xs">Nessuna ricerca presente. Aggiungine una nuova!</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-100 text-neutral-400 uppercase font-mono text-[10px]">
                    <th className="pb-3 w-12 text-center">Top 5</th>
                    <th className="pb-3">Titolo & DOI</th>
                    <th className="pb-3">Journal & Anno</th>
                    <th className="pb-3">Categoria</th>
                    <th className="pb-3">Autori</th>
                    <th className="pb-3 text-right">Azioni</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {researchList.map((item) => (
                    <tr key={item.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="py-4 pr-2 text-center">
                        <button
                          type="button"
                          disabled={togglingId === item.id}
                          onClick={() => handleToggleFeatured(item)}
                          title={
                            item.isFeatured
                              ? "Rimuovi dalla cartella Research Papers"
                              : "Aggiungi alla cartella Research Papers (max 5)"
                          }
                          className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full border transition-all cursor-pointer disabled:opacity-50 ${
                            item.isFeatured
                              ? "border-amber-300 bg-amber-50 text-amber-500"
                              : "border-neutral-200 bg-white text-neutral-300 hover:border-amber-300 hover:text-amber-400"
                          }`}
                        >
                          <Star className={`h-4 w-4 ${item.isFeatured ? "fill-amber-400" : ""}`} />
                        </button>
                      </td>
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-neutral-900 line-clamp-1">{item.title}</span>
                          {item.pdfUrl && (
                            <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700 border border-emerald-200/70">
                              <FileText className="h-2.5 w-2.5" />
                              PDF
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-neutral-400 font-mono">{item.doi || "No DOI"}</div>
                      </td>

                      <td className="py-4 whitespace-nowrap">
                        <div className="font-semibold text-neutral-800">{item.journal || "Journal"}</div>
                        <div className="text-[11px] text-neutral-400 font-mono">{item.year}</div>
                      </td>

                      <td className="py-4 whitespace-nowrap">
                        <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-[10px] font-bold">
                          {item.category}
                        </span>
                      </td>

                      <td className="py-4 text-neutral-600 line-clamp-1 max-w-[180px]">
                        {item.authors}
                      </td>

                      <td className="py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/research/${item.slug}`}
                            target="_blank"
                            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors"
                            title="Vedi paper sul sito"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => openEditModal(item)}
                            className="w-8 h-8 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 flex items-center justify-center transition-colors cursor-pointer"
                            title="Modifica pubblicazione"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeletePaper(item.id)}
                            className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center transition-colors cursor-pointer"
                            title="Elimina ricerca"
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

        {/* Modal Creazione / Modifica Paper */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-[32px] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-neutral-200 my-8">
              
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-100">
                <h3 className="text-xl font-bold text-neutral-900">
                  {editingId ? "Modifica Pubblicazione" : "Registra Nuova Pubblicazione"}
                </h3>
                <button
                  onClick={closeModal}
                  className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-500 hover:text-black flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSavePaper} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Titolo Studio Scientifico *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Es: Analisi sEMG del Gran Dorsale..."
                    className="w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-medium focus:outline-none focus:border-neutral-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                      Slug URL
                    </label>
                    <input
                      type="text"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-mono"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                      Categoria
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-medium"
                    >
                      {RESEARCH_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                      {category && !RESEARCH_CATEGORIES.includes(category) && (
                        <option value={category}>{category}</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                      Anno Pubblicazione
                    </label>
                    <input
                      type="number"
                      value={year}
                      onChange={(e) => setYear(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                      Rivista / Journal
                    </label>
                    <input
                      type="text"
                      value={journal}
                      onChange={(e) => setJournal(e.target.value)}
                      placeholder="es: Journal of Strength & Cond."
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                      Identificativo DOI
                    </label>
                    <input
                      type="text"
                      value={doi}
                      onChange={(e) => setDoi(e.target.value)}
                      placeholder="es: 10.3390/jfmk2024-dfd01"
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Autori & Affiliazioni
                  </label>
                  <input
                    type="text"
                    value={authors}
                    onChange={(e) => setAuthors(e.target.value)}
                    placeholder="Domenico Di Fonza, et al. (UniMol)"
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Abstract dello Studio *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={abstract}
                    onChange={(e) => setAbstract(e.target.value)}
                    placeholder="Sintesi metodologica e risultati della sperimentazione..."
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Risultati Chiave (Key Findings)
                  </label>
                  <input
                    type="text"
                    value={keyFindings}
                    onChange={(e) => setKeyFindings(e.target.value)}
                    placeholder="Es: +34% attivazione Latissimus Dorsi con traiettoria fisiologica..."
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-4">
                  <PdfUploadField value={pdfUrl} onChange={setPdfUrl} />
                  <ColorPickerField label="Colore dorso / etichetta (opzionale)" value={color} onChange={setColor} />
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => {
                        if (e.target.checked && !editingId && featuredCount >= 5) {
                          alert("Hai già 5 articoli in evidenza. Rimuovine uno dalla stella prima di aggiungerne un altro.");
                          return;
                        }
                        setIsFeatured(e.target.checked);
                      }}
                      className="h-4 w-4 rounded border-neutral-300 text-amber-500 focus:ring-amber-400"
                    />
                    <span>Mostra nella cartella animata &quot;Research Papers&quot; (max 5)</span>
                  </label>
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Contenuto Esteso (Opzionale)
                  </label>
                  <textarea
                    rows={4}
                    value={fullContent}
                    onChange={(e) => setFullContent(e.target.value)}
                    placeholder="Approccio metodologico, discussione o testo completo della ricerca..."
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs leading-relaxed"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-5 py-2.5 rounded-full text-xs font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                  >
                    Annulla
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 disabled:opacity-50 transition-all shadow-sm cursor-pointer"
                  >
                    {submitting
                      ? "Salvataggio..."
                      : editingId
                        ? "Salva Modifiche"
                        : "Salva Paper"}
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
