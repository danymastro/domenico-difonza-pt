"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, HelpCircle, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export default function AdminFaqsPage() {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [saving, setSaving] = useState(false);

  const loadFaqs = async () => {
    try {
      const res = await fetch("/api/faqs");
      const data = await res.json();
      if (Array.isArray(data)) setFaqs(data);
    } catch (err) {
      console.error("Errore caricamento FAQ:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFaqs();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setQuestion("");
    setAnswer("");
  };

  const startEdit = (item: FaqItem) => {
    setEditingId(item.id);
    setQuestion(item.question);
    setAnswer(item.answer);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/faqs", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingId ? { id: editingId, question, answer } : { question, answer }
        ),
      });
      if (res.ok) {
        resetForm();
        await loadFaqs();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Eliminare questa domanda frequente?")) return;
    const res = await fetch(`/api/faqs?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      if (editingId === id) resetForm();
      await loadFaqs();
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-[#111111] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Torna alla Dashboard</span>
        </Link>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2 border border-emerald-200/70">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Gestione Domande Frequenti</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            FAQ del Sito
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Aggiungi, modifica o rimuovi le FAQ mostrate nella Home di DFD Studio. Usa un a capo per
            separare più paragrafi nella risposta.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm space-y-5 mb-8"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-extrabold text-[#111111]">
              {editingId ? "Modifica FAQ" : "Nuova FAQ"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 text-xs font-bold text-neutral-500 hover:text-neutral-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
                Annulla
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Domanda *
            </label>
            <input
              type="text"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Es. Come funziona la prima valutazione in studio?"
              className="w-full px-4 py-3 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Risposta *
            </label>
            <textarea
              rows={4}
              required
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Scrivi la risposta completa..."
              className="w-full px-4 py-3 rounded-2xl border border-neutral-200 text-sm text-[#111111] focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] hover:bg-emerald-700 text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {editingId ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{saving ? "Salvataggio..." : editingId ? "Aggiorna FAQ" : "Aggiungi FAQ"}</span>
            </button>
          </div>
        </form>

        {/* List */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-sm">
          <h2 className="text-lg font-extrabold text-[#111111] mb-5">
            FAQ Pubblicate ({faqs.length})
          </h2>

          {loading ? (
            <div className="py-10 text-center text-neutral-400">Caricamento...</div>
          ) : faqs.length === 0 ? (
            <div className="py-10 text-center text-neutral-400 text-sm">
              Nessuna FAQ inserita.
            </div>
          ) : (
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="p-5 rounded-2xl border border-neutral-200/80 bg-[#FAFAFA] flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-base font-extrabold text-[#111111]">{faq.question}</h3>
                    <p className="text-xs text-neutral-600 whitespace-pre-line leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEdit(faq)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-neutral-200 text-xs font-bold text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Modifica
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(faq.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-red-50 border border-red-200 text-xs font-bold text-red-700 hover:bg-red-100 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Elimina
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
