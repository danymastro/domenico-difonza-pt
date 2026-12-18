"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }
      setError("Credenziali non valide");
    } catch {
      setError("Errore di rete, riprova");
    }
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA] px-4 pt-20">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-[28px] border border-neutral-200 bg-white p-8 shadow-xl shadow-black/[0.04]"
      >
        <span className="mb-5 flex size-11 items-center justify-center rounded-2xl bg-[#171F14] text-[#B9FF4B]">
          <Lock className="size-5" />
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#111111]">Backoffice DFD Studio</h1>
        <p className="mt-1 mb-6 text-sm text-neutral-500">Accesso riservato.</p>

        <label className="mb-1 block text-xs font-bold text-neutral-600" htmlFor="u">
          Utente
        </label>
        <input
          id="u"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="mb-4 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-[#3C6328] focus:ring-2 focus:ring-[#B9FF4B]/60"
        />

        <label className="mb-1 block text-xs font-bold text-neutral-600" htmlFor="p">
          Password
        </label>
        <input
          id="p"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="mb-4 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-[#3C6328] focus:ring-2 focus:ring-[#B9FF4B]/60"
        />

        {error && <p className="mb-4 text-sm font-medium text-rose-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded-full bg-[#B9FF4B] py-3 text-sm font-extrabold text-[#171F14] transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60"
        >
          {loading ? "Accesso…" : "Accedi"}
        </button>
      </form>
    </div>
  );
}
