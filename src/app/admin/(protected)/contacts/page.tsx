"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageSquare, Phone, Search, Users } from "lucide-react";
import { ContactMessage } from "@/lib/types";
import { WhatsAppIcon } from "@/components/ui/icons";

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("tutti");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const fetchContacts = async () => {
    try {
      const res = await fetch("/api/contact");
      const data = await res.json();
      setContacts(data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching contacts:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleStatusChange = async (id: number, newStatus: ContactMessage["status"]) => {
    try {
      await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      fetchContacts();
    } catch (err) {
      console.error("Error updating contact status:", err);
    }
  };

  const filteredContacts = contacts.filter((c) => {
    const matchesStatus = filterStatus === "tutti" || c.status === filterStatus;
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.phone && c.phone.includes(searchQuery)) ||
      (c.message && c.message.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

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
              Richieste di Consulenza & Lead
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500">
              Gestisci i messaggi inviati dai potenziali atleti e clienti dalla landing page.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold bg-white px-4 py-2 rounded-full border border-neutral-200 shadow-sm text-neutral-800">
              Totale Lead: {contacts.length}
            </span>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            {["tutti", "nuovo", "contattato", "completato"].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-all ${
                  filterStatus === st
                    ? "bg-[#111111] text-white shadow-sm"
                    : "bg-white text-neutral-600 hover:text-black border border-neutral-200"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cerca nome, email o telefono..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-neutral-200 rounded-full text-xs font-medium text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-400 shadow-sm"
            />
          </div>
        </div>

        {/* Contacts Table */}
        <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-neutral-200/80 shadow-sm overflow-hidden">
          {loading ? (
            <div className="py-12 text-center text-neutral-400 text-xs">Caricamento contatti...</div>
          ) : filteredContacts.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 text-xs">Nessuna richiesta trovata.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-100 text-neutral-400 uppercase font-mono text-[10px]">
                    <th className="pb-3">Data</th>
                    <th className="pb-3">Cliente</th>
                    <th className="pb-3">Obiettivo & Messaggio</th>
                    <th className="pb-3">Stato</th>
                    <th className="pb-3 text-right">Contatto Diretto</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {filteredContacts.map((c) => (
                    <tr key={c.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="py-4 whitespace-nowrap text-neutral-400 font-mono text-[11px]">
                        {c.createdAt}
                      </td>

                      <td className="py-4 pr-4">
                        <div className="font-bold text-neutral-900">{c.name}</div>
                        <div className="text-[11px] text-neutral-500">{c.email}</div>
                        {c.phone && (
                          <div className="text-[11px] text-neutral-700 font-mono font-medium">{c.phone}</div>
                        )}
                      </td>

                      <td className="py-4 pr-4 max-w-sm">
                        {c.goal && (
                          <span className="inline-block bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-1">
                            {c.goal}
                          </span>
                        )}
                        <p className="text-neutral-600 text-xs line-clamp-2">
                          {c.message || "Nessun messaggio specificato."}
                        </p>
                      </td>

                      <td className="py-4 whitespace-nowrap">
                        <select
                          value={c.status}
                          onChange={(e) => handleStatusChange(c.id, e.target.value as any)}
                          className={`text-[10px] font-bold px-3 py-1 rounded-full border focus:outline-none cursor-pointer ${
                            c.status === "nuovo"
                              ? "bg-amber-50 text-amber-800 border-amber-200"
                              : c.status === "contattato"
                              ? "bg-blue-50 text-blue-800 border-blue-200"
                              : "bg-emerald-50 text-emerald-800 border-emerald-200"
                          }`}
                        >
                          <option value="nuovo">Nuovo</option>
                          <option value="contattato">Contattato</option>
                          <option value="completato">Completato</option>
                        </select>
                      </td>

                      <td className="py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          {c.phone && (
                            <>
                              <a
                                href={`https://wa.me/${c.phone.replace(/[^0-9]/g, "")}?text=Ciao%20${encodeURIComponent(c.name)},%20ti%20contatto%20da%20DFD%20Studio%20in%20merito%20alla%20tua%20richiesta.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[11px] transition-colors"
                              >
                                <WhatsAppIcon className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </a>

                              <a
                                href={`tel:${c.phone}`}
                                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors"
                                title="Chiama al telefono"
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </a>
                            </>
                          )}

                          <a
                            href={`mailto:${c.email}?subject=Richiesta%20Informazioni%20DFD%20Studio`}
                            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors"
                            title="Invia email"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
