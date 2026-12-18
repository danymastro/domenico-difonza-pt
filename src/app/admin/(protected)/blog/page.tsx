"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, Pencil, Plus, Trash2, X } from "lucide-react";
import { BlogPost } from "@/lib/types";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

const BLOG_CATEGORIES = ["Allenamento", "Fisiologia", "Nutrizione", "Prevenzione"];
const DEFAULT_BLOG_IMAGE =
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80";

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("Allenamento");
  const [readTime, setReadTime] = useState("5 min");
  const [imageUrl, setImageUrl] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/blog");
      const data = await res.json();
      setPosts(data || []);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching blog posts:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/blog")
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setPosts(data || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error fetching blog posts:", err);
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
    setCategory("Allenamento");
    setReadTime("5 min");
    setImageUrl("");
    setExcerpt("");
    setContent("");
    setIsPublished(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (post: BlogPost) => {
    setEditingId(post.id);
    setTitle(post.title);
    setSlug(post.slug);
    setCategory(post.category || "Allenamento");
    setReadTime(post.readTime || "5 min");
    setImageUrl(post.imageUrl || "");
    setExcerpt(post.excerpt || "");
    setContent(post.content || "");
    setIsPublished(post.isPublished);
    setIsModalOpen(true);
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

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert("Compila almeno titolo e contenuto dell'articolo.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/blog", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(editingId ? { id: editingId } : {}),
          title,
          slug,
          category,
          readTime,
          imageUrl: imageUrl || DEFAULT_BLOG_IMAGE,
          excerpt: excerpt || content.slice(0, 140) + "...",
          content,
          isPublished,
        }),
      });

      if (res.ok) {
        closeModal();
        fetchPosts();
      } else {
        const errData = await res.json();
        alert(errData.error || "Errore nel salvataggio dell'articolo");
      }
    } catch (err) {
      console.error("Error saving post:", err);
      alert("Errore di rete durante il salvataggio dell'articolo.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePost = async (id: number) => {
    if (!confirm("Sei sicuro di voler eliminare questo articolo?")) return;

    try {
      const res = await fetch(`/api/blog?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchPosts();
      }
    } catch (err) {
      console.error("Error deleting post:", err);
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
              Gestione Articoli Blog
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500">
              Crea, modifica ed elimina gli articoli scientifici pubblicati sul blog.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-all shadow-sm self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Nuovo Articolo</span>
          </button>
        </div>

        {/* Articles Table */}
        <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-neutral-200/80 shadow-sm overflow-hidden">
          {loading ? (
            <div className="py-12 text-center text-neutral-400 text-xs">Caricamento articoli...</div>
          ) : posts.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 text-xs">Nessun articolo presente. Creane uno nuovo!</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-100 text-neutral-400 uppercase font-mono text-[10px]">
                    <th className="pb-3">Articolo</th>
                    <th className="pb-3">Categoria</th>
                    <th className="pb-3">Lettura</th>
                    <th className="pb-3">Data</th>
                    <th className="pb-3 text-right">Azioni</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="py-4 pr-4">
                        <div className="font-bold text-neutral-900 line-clamp-1">{post.title}</div>
                        <div className="text-[11px] text-neutral-400 font-mono">/blog/{post.slug}</div>
                      </td>

                      <td className="py-4 whitespace-nowrap">
                        <span className="bg-neutral-100 text-neutral-700 px-2.5 py-1 rounded-full text-[10px] font-bold">
                          {post.category}
                        </span>
                      </td>

                      <td className="py-4 text-neutral-500 whitespace-nowrap font-mono text-[11px]">
                        {post.readTime}
                      </td>

                      <td className="py-4 text-neutral-500 whitespace-nowrap font-mono text-[11px]">
                        {post.createdAt}
                      </td>

                      <td className="py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors"
                            title="Vedi articolo sul sito"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => openEditModal(post)}
                            className="w-8 h-8 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 flex items-center justify-center transition-colors cursor-pointer"
                            title="Modifica articolo"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeletePost(post.id)}
                            className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center transition-colors cursor-pointer"
                            title="Elimina articolo"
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

        {/* Modal Creazione / Modifica Articolo */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-[32px] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-neutral-200 my-8">
              
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-100">
                <h3 className="text-xl font-bold text-neutral-900">
                  {editingId ? "Modifica Articolo Blog" : "Crea Nuovo Articolo Blog"}
                </h3>
                <button
                  onClick={closeModal}
                  className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-500 hover:text-black flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSavePost} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Titolo Articolo *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Es: Ipertrofia Regionale: Cosa Dice la Scienza"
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
                      {BLOG_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                      {category && !BLOG_CATEGORIES.includes(category) && (
                        <option value={category}>{category}</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                      Tempo Lettura
                    </label>
                    <input
                      type="text"
                      value={readTime}
                      onChange={(e) => setReadTime(e.target.value)}
                      placeholder="es: 6 min"
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80">
                  <ImageUploadField
                    label="Immagine di Copertina"
                    value={imageUrl}
                    onChange={setImageUrl}
                    folder="blog"
                    accent="emerald"
                    previewAspect="landscape"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Estratto Breve (Anteprima)
                  </label>
                  <textarea
                    rows={2}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Breve sintesi che appare nella lista articoli..."
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-neutral-700 uppercase tracking-wider text-[10px] mb-1">
                    Contenuto Completo dell&apos;Articolo *
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Scrivi qui il contenuto completo..."
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-xs leading-relaxed"
                  />
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="h-4 w-4 rounded border-neutral-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Articolo pubblicato sul sito</span>
                </label>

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
                        : "Pubblica Articolo"}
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
