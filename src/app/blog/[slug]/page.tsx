import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar, Share2, ArrowUpRight, GraduationCap, Microscope } from "lucide-react";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/store";
import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Articolo non trovato | DFD Studio" };
  }
  return {
    title: `${post.title} | Domenico Di Fonza`,
    description: post.excerpt,
  };
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Related posts
  const allPosts = await getBlogPosts();
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      <article className="max-w-4xl mx-auto">
        
        {/* Navigation / Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Torna a tutti gli articoli</span>
          </Link>
        </div>

        {/* Header */}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111111] leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-neutral-200/80 text-xs text-neutral-500 font-medium">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs">
                  DF
                </div>
                <span className="text-neutral-900 font-bold">Dott. Domenico Di Fonza</span>
              </div>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.createdAt}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <div className="text-[11px] font-mono text-neutral-400">
              REVISIONE SCIENTIFICA
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {post.imageUrl && (
          <div className="relative w-full h-[360px] sm:h-[450px] rounded-[32px] overflow-hidden mb-12 shadow-lg border border-neutral-200/60">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Main Content Body */}
        <div className="bg-white rounded-[36px] p-6 sm:p-10 md:p-14 border border-neutral-200/80 shadow-sm mb-16">
          <div className="prose prose-neutral max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-neutral-900 prose-p:text-neutral-700 prose-p:leading-relaxed prose-p:text-base sm:prose-p:text-lg prose-strong:text-neutral-900 whitespace-pre-line font-sans">
            {post.content}
          </div>

          {/* Key Takeaways Box */}
          <div className="mt-12 p-6 sm:p-8 bg-neutral-50 rounded-2xl border border-neutral-200/80">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-800 font-bold mb-3">
              <Microscope className="w-4 h-4" />
              PUNTI CHIAVE DELL'ANALISI
            </div>
            <ul className="space-y-2.5 text-sm text-neutral-700 font-medium">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                La stimolazione muscolare richiede tensione meccanica su unità motorie ad alto reclutamento.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                L'allineamento dei bracci di leva minimizza lo shear stress articolare ottimizzando la traiettoria.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                Protocolli personalizzati riducono del 70% il rischio di sovraccarico tendineo cronico.
              </li>
            </ul>
          </div>
        </div>

        {/* Author Bio Card */}
        <div className="bg-white rounded-[32px] p-8 border border-neutral-200/80 shadow-sm flex flex-col sm:flex-row items-center gap-6 mb-16">
          <div className="w-20 h-20 rounded-2xl bg-neutral-900 text-white flex items-center justify-center font-bold text-2xl shrink-0 shadow-md">
            DF
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-neutral-900">Dott. Domenico Di Fonza</h3>
              <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">
                Autore
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed mb-3">
              PhD Candidate in Scienze Motorie e della Salute presso l'Università del Molise. Docente formatore e Personal Trainer a Campobasso, specializzato in elettromiografia (sEMG) e biomeccanica avanzata.
            </p>
            <div className="flex items-center gap-4 text-xs font-bold text-neutral-800">
              <Link href="/research" className="hover:text-emerald-700 transition-colors">
                Vedi le Pubblicazioni Scientifiche →
              </Link>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900 mb-6">
              Articoli Correlati
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="group bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-base font-bold text-neutral-900 group-hover:text-emerald-700 transition-colors leading-snug mb-2">
                      {related.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-neutral-900 mt-4">
                    <span>Leggi</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </article>
    </div>
  );
}
