"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, Calendar, Search } from "lucide-react";
import { BlogPost } from "@/lib/types";

export default function BlogListingPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blog")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching blog posts:", err);
        setLoading(false);
      });
  }, []);

  const filteredPosts = posts.filter((post) => {
    return (
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1480px] mx-auto">
        
        {/* Header: Title DFD Studio Blog (Clean, no badges) */}
        <div className="max-w-3xl mb-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#111111] leading-tight mb-4 font-sans">
            DFD Studio Blog
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 font-sans leading-relaxed">
            Articoli di fisiologia dell&apos;esercizio, biomeccanica clinica e nutrizione strategica. Senza miti, solo evidenze scientifiche e pratica sul campo.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full max-w-md mb-10">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cerca negli articoli..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-neutral-200/80 rounded-full text-xs sm:text-sm font-medium text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-400 shadow-sm"
          />
        </div>

        {/* Articles Grid */}
        {loading ? (
          <div className="py-20 text-center text-neutral-400 font-medium font-sans">Caricamento articoli...</div>
        ) : filteredPosts.length === 0 ? (
          <div className="bg-white rounded-[32px] p-12 sm:p-16 text-center border border-neutral-200/80 shadow-sm my-8">
            <p className="text-lg font-bold text-[#111111] font-sans mb-2">
              {posts.length === 0 ? "Nuovi articoli in arrivo" : "Nessun articolo trovato"}
            </p>
            <p className="text-sm text-neutral-500 font-sans max-w-md mx-auto">
              {posts.length === 0
                ? "Stiamo preparando nuovi approfondimenti di fisiologia dell'esercizio, biomeccanica clinica e nutrizione."
                : "Nessun articolo corrisponde ai criteri di ricerca selezionati."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-[32px] border border-neutral-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-neutral-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image without category tag badges */}
                  {post.imageUrl && (
                    <div className="relative w-full h-52 overflow-hidden bg-neutral-100">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  {/* Body */}
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center gap-3 text-xs text-neutral-400 mb-3 font-medium font-sans">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.createdAt}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors mb-3 leading-snug font-sans">
                      {post.title}
                    </h2>

                    <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3 font-sans">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-6 sm:p-7 pt-0">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors font-sans"
                  >
                    <span>Leggi Articolo Completo</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
