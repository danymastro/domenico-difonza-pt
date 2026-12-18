"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function BookingForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("Ipertrofia & Forza");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, goal, message }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center text-white my-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h4 className="text-xl font-bold mb-1">Richiesta Inviata con Successo!</h4>
        <p className="text-xs text-neutral-300">
          Domenico analizzerà i tuoi obiettivi e ti ricontatterà entro 24 ore lavorative.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/10 text-white my-4 space-y-4 text-left">
      <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 mb-2">
        OPPURE COMPILA IL FORM PER UNA VALUTAZIONE PERSONALIZZATA
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
            Nome e Cognome *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Mario Rossi"
            className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-emerald-400"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
            Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="mario.rossi@email.com"
            className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-emerald-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
            Telefono / WhatsApp
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+39 340 000 0000"
            className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-emerald-400"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
            Obiettivo Primario
          </label>
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-400"
          >
            <option value="Ipertrofia & Forza" className="bg-neutral-900">Ipertrofia & Forza Massimale</option>
            <option value="Ricomposizione & Dimagrimento" className="bg-neutral-900">Ricomposizione & Dimagrimento</option>
            <option value="Prevenzione & Dolori Articolari" className="bg-neutral-900">Prevenzione & Dolori Articolari</option>
            <option value="Valutazione sEMG Biomeccanica" className="bg-neutral-900">Valutazione sEMG in Studio</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
          Messaggio o Esperienza Precedente (Opzionale)
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Racconta brevemente da quanto ti alleni o eventuali infortuni pregressi..."
          className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-emerald-400"
        />
      </div>

      <div className="flex items-center justify-between pt-2">
        <span className="text-[10px] text-neutral-400">
          🔒 I tuoi dati sono trattati nel rispetto della privacy.
        </span>

        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs transition-all shadow-md hover:scale-105 active:scale-95 disabled:opacity-50"
        >
          <Send className="w-3.5 h-3.5" />
          <span>{status === "loading" ? "Invio in corso..." : "Invia Richiesta"}</span>
        </button>
      </div>

      {status === "error" && (
        <div className="text-xs text-red-400 text-center pt-2">
          Si è verificato un errore. Riprova o scrivi direttamente su WhatsApp.
        </div>
      )}
    </form>
  );
}
