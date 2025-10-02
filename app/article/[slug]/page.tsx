"use client";

import Link from "next/link";
import { getArticleBySlug } from "@/data/articles";
import { notFound } from "next/navigation";

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <Link href="/" className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-2">
            ← Retour aux articles
          </Link>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
            <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-medium">
              {article.category}
            </span>
            <span>{article.readTime}</span>
            <span>{new Date(article.publishedAt).toLocaleDateString("fr-FR")}</span>
          </div>

          <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
            {article.title}
          </h1>

          <p className="text-xl text-slate-600 leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-slate-200 mb-8">
          <h3 className="font-bold text-lg text-slate-900 mb-4">Bénéfices principaux</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {article.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-emerald-500 text-xl mt-0.5">✓</span>
                <span className="text-slate-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="prose prose-lg prose-slate max-w-none mb-12">
          <div dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, "<br />") }} />
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 mb-8">
          <h3 className="font-bold text-2xl text-emerald-900 mb-4">
            Produit recommandé
          </h3>
          <p className="text-slate-700 mb-6">
            Nous avons sélectionné pour vous un produit de qualité supérieure, certifié bio et testé en laboratoire.
          </p>
          <a
            href={article.affiliateLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-xl transition-all hover:scale-105"
          >
            {article.affiliateButtonText} →
          </a>
          <p className="text-xs text-slate-500 mt-4">
            * Lien d&apos;affiliation - Nous touchons une commission si vous achetez via ce lien, sans frais supplémentaires pour vous.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            📚 Références scientifiques
          </h3>
          <ul className="space-y-3 text-sm text-slate-700">
            {article.scientificReferences.map((ref, idx) => (
              <li key={idx} className="pl-4 border-l-2 border-slate-300">
                {ref}
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 mt-6">
            Les informations présentées sont basées sur des études scientifiques publiées dans des revues à comité de lecture. Consultez toujours un professionnel de santé avant de débuter une supplémentation.
          </p>
        </div>
      </article>

      <footer className="border-t border-slate-200 bg-white mt-16">
        <div className="max-w-4xl mx-auto px-6 py-12 text-center">
          <Link href="/" className="text-emerald-600 hover:text-emerald-700 font-semibold">
            ← Découvrir d&apos;autres super-aliments
          </Link>
        </div>
      </footer>
    </div>
  );
}
