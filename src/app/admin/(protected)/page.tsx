"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Clock, FileText, FlaskConical, GraduationCap, HelpCircle, MessageSquare, Phone, Plus, Sparkles, TrendingUp, Users } from "lucide-react";
import { BlogPost, ContactMessage, ScientificResearch, PhysicalTransformation } from "@/lib/types";
import { WhatsAppIcon } from "@/components/ui/icons";

export default function AdminDashboard() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [research, setResearch] = useState<ScientificResearch[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [transformations, setTransformations] = useState<PhysicalTransformation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [bRes, rRes, cRes, tRes] = await Promise.all([
        fetch("/api/blog").then((r) => r.json()),
        fetch("/api/research").then((r) => r.json()),
        fetch("/api/contact").then((r) => r.json()),
        fetch("/api/transformations").then((r) => r.json()),
      ]);
      setBlogs(bRes || []);
      setResearch(rRes || []);
      setContacts(cRes || []);
      setTransformations(tRes || []);
      setLoading(false);
    } catch (err) {
      console.error("Error loading dashboard data:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatusChange = async (id: number, newStatus: ContactMessage["status"]) => {
    try {
      await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      fetchData();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const newContactsCount = contacts.filter((c) => c.status === "nuovo").length;

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-neutral-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Pannello di Amministrazione DFD Studio
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Backoffice CMS & Gestione Portale
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/transformations"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Nuova Trasformazione</span>
            </Link>
            <Link
              href="/admin/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-all shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Nuovo Articolo</span>
            </Link>
            <Link
              href="/admin/research"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-neutral-300 text-neutral-900 text-xs font-bold hover:bg-neutral-50 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Nuovo Paper</span>
            </Link>
            <Link
              href="/admin/bio"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-neutral-300 text-neutral-900 text-xs font-bold hover:bg-neutral-50 transition-all"
            >
              <GraduationCap className="w-4 h-4 text-emerald-600" />
              <span>Bio &amp; Timeline</span>
            </Link>
            <Link
              href="/admin/faqs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-neutral-300 text-neutral-900 text-xs font-bold hover:bg-neutral-50 transition-all"
            >
              <HelpCircle className="w-4 h-4 text-emerald-600" />
              <span>Gestisci FAQ</span>
            </Link>
          </div>
        </div>

        {/* Stats Bento Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
          
          <Link
            href="/admin/transformations"
            className="group bg-white rounded-3xl p-5 sm:p-6 border border-neutral-200/80 shadow-sm hover:shadow-md transition-all hover:border-emerald-500"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-[#111111] mb-1 font-mono">
              {loading ? "..." : transformations.length}
            </div>
            <div className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
              Trasformazioni Fisiche
            </div>
          </Link>

          <Link
            href="/admin/blog"
            className="group bg-white rounded-3xl p-5 sm:p-6 border border-neutral-200/80 shadow-sm hover:shadow-md transition-all hover:border-neutral-400"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                <FileText className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-[#111111] mb-1 font-mono">
              {loading ? "..." : blogs.length}
            </div>
            <div className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
              Articoli Pubblicati
            </div>
          </Link>

          <Link
            href="/admin/research"
            className="group bg-white rounded-3xl p-5 sm:p-6 border border-neutral-200/80 shadow-sm hover:shadow-md transition-all hover:border-neutral-400"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <FlaskConical className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-[#111111] mb-1 font-mono">
              {loading ? "..." : research.length}
            </div>
            <div className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
              Paper & Ricerche
            </div>
          </Link>

          <Link
            href="/admin/contacts"
            className="group bg-white rounded-3xl p-5 sm:p-6 border border-neutral-200/80 shadow-sm hover:shadow-md transition-all hover:border-neutral-400"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1 bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase font-mono">
                {newContactsCount} Nuovi
              </div>
            </div>
            <div className="text-3xl sm:text-4xl font-black text-[#111111] mb-1 font-mono">
              {loading ? "..." : contacts.length}
            </div>
            <div className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
              Richieste Clienti
            </div>
          </Link>

        </div>

        {/* Two Columns: Recent Inquiries + Quick Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Recent Leads Table */}
          <div className="lg:col-span-8 bg-white rounded-[32px] p-6 sm:p-8 border border-neutral-200/80 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-neutral-900">Ultime Richieste di Contatto</h2>
                <p className="text-xs text-neutral-500">Lead arrivati dalla landing page</p>
              </div>
              <Link
                href="/admin/contacts"
                className="text-xs font-bold text-neutral-900 hover:text-emerald-700 transition-colors"
              >
                Vedi Tutti ({contacts.length}) →
              </Link>
            </div>

            {loading ? (
              <div className="py-12 text-center text-neutral-400 text-xs">Caricamento lead...</div>
            ) : contacts.length === 0 ? (
              <div className="py-12 text-center text-neutral-400 text-xs">Nessuna richiesta ricevuta finora.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-neutral-100 text-neutral-400 uppercase font-mono text-[10px]">
                      <th className="pb-3">Cliente</th>
                      <th className="pb-3">Obiettivo</th>
                      <th className="pb-3">Stato</th>
                      <th className="pb-3 text-right">Azioni Rapide</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {contacts.slice(0, 5).map((contact) => (
                      <tr key={contact.id} className="hover:bg-neutral-50/50 transition-colors">
                        <td className="py-4 font-semibold text-neutral-900">
                          <div>{contact.name}</div>
                          <div className="text-[11px] font-normal text-neutral-400">{contact.email}</div>
                          {contact.phone && (
                            <div className="text-[10px] font-mono text-neutral-400">{contact.phone}</div>
                          )}
                        </td>

                        <td className="py-4 text-neutral-600">
                          <span className="bg-neutral-100 px-2 py-0.5 rounded-full text-[10px] font-medium">
                            {contact.goal || "Generale"}
                          </span>
                        </td>

                        <td className="py-4">
                          <select
                            value={contact.status}
                            onChange={(e) => handleStatusChange(contact.id, e.target.value as any)}
                            className={`text-[10px] font-bold px-2 py-1 rounded-full border focus:outline-none cursor-pointer ${
                              contact.status === "nuovo"
                                ? "bg-amber-50 text-amber-800 border-amber-200"
                                : contact.status === "contattato"
                                ? "bg-blue-50 text-blue-800 border-blue-200"
                                : "bg-emerald-50 text-emerald-800 border-emerald-200"
                            }`}
                          >
                            <option value="nuovo">Nuovo</option>
                            <option value="contattato">Contattato</option>
                            <option value="completato">Completato</option>
                          </select>
                        </td>

                        <td className="py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {contact.phone && (
                              <a
                                href={`https://wa.me/${contact.phone.replace(/[^0-9]/g, "")}?text=Ciao%20${encodeURIComponent(contact.name)},%20ti%20contatto%20da%20DFD%20Studio%20in%20merito%20alla%20tua%20richiesta.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-8 h-8 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 flex items-center justify-center transition-colors"
                                title="Scrivi su WhatsApp"
                              >
                                <WhatsAppIcon className="w-4 h-4" />
                              </a>
                            )}
                            <a
                              href={`mailto:${contact.email}`}
                              className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors"
                              title="Invia Email"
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

          {/* Right: Quick Links & Summary */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick Actions Card */}
            <div className="bg-white rounded-[32px] p-6 sm:p-7 border border-neutral-200/80 shadow-sm">
              <h3 className="text-base font-bold text-neutral-900 mb-4">
                Gestione Rapida Contenuti
              </h3>

              <div className="space-y-3">
                <Link
                  href="/admin/transformations"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/60 hover:bg-emerald-100/60 transition-colors text-xs font-bold text-emerald-950"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>Cambiamenti Fisici / Prima & Dopo ({transformations.length})</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-600" />
                </Link>

                <Link
                  href="/admin/blog"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-neutral-100/80 transition-colors text-xs font-semibold text-neutral-800"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-orange-600" />
                    <span>Gestione Articoli Blog ({blogs.length})</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                </Link>

                <Link
                  href="/admin/research"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-neutral-100/80 transition-colors text-xs font-semibold text-neutral-800"
                >
                  <div className="flex items-center gap-3">
                    <FlaskConical className="w-4 h-4 text-blue-600" />
                    <span>Gestione Paper Scientifici ({research.length})</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                </Link>

                <Link
                  href="/admin/conferences"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-neutral-100/80 transition-colors text-xs font-semibold text-neutral-800"
                >
                  <div className="flex items-center gap-3">
                    <Award className="w-4 h-4 text-emerald-600" />
                    <span>Gestione Congressi &amp; Conferenze</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                </Link>

                <Link
                  href="/admin/contacts"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-neutral-50 hover:bg-neutral-100/80 transition-colors text-xs font-semibold text-neutral-800"
                >
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-emerald-600" />
                    <span>Archivio Richieste Clienti ({contacts.length})</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                </Link>
              </div>
            </div>

            {/* Cloudflare & Architecture Status */}
            <div className="bg-white rounded-[32px] p-6 sm:p-7 border border-neutral-200/80 shadow-sm text-xs">
              <div className="flex items-center gap-2 font-mono font-bold text-neutral-400 uppercase text-[10px] mb-3">
                INFRASTRUTTURA CLOUDFLARE
              </div>
              <div className="space-y-2 text-neutral-600">
                <div className="flex justify-between py-1 border-b border-neutral-100">
                  <span>Database:</span>
                  <span className="font-bold text-neutral-900 font-mono">D1 SQLite Store</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-100">
                  <span>Deployment:</span>
                  <span className="font-bold text-neutral-900 font-mono">Cloudflare Workers</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Rendering:</span>
                  <span className="font-bold text-emerald-700 font-mono">Next.js Turbopack Edge</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
