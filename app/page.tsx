"use client";

import Link from "next/link";
import { articles } from "@/data/articles";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">SuperAliments</h1>
              <p className="text-sm text-slate-600 mt-1">Science & Nutrition</p>
            </div>
            <nav className="flex gap-6 text-sm">
              <a href="#articles" className="text-slate-600 hover:text-slate-900 transition">Articles</a>
              <a href="#about" className="text-slate-600 hover:text-slate-900 transition">À propos</a>
            </nav>
          </div>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-5xl font-bold text-slate-900 mb-6">
          Optimisez votre santé avec<br />
          <span className="text-emerald-600">la science des super-aliments</span>
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Découvrez les super-aliments validés par la recherche scientifique. Références, études cliniques et recommandations pratiques.
        </p>
      </section>

      <section id="articles" className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link key={article.id} href={`/article/${article.slug}`} className="group">
              <article className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                <div className="text-6xl mb-4">{article.image}</div>
                
                <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                  <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-medium">
                    {article.category}
                  </span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition">
                  {article.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">
                  {article.excerpt}
                </p>

                <div className="space-y-2 mb-4">
                  {article.benefits.slice(0, 3).map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <span className="text-sm font-semibold text-emerald-600 group-hover:text-emerald-700">
                    Lire l&apos;article →
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-slate-900 mb-3">SuperAliments</h3>
              <p className="text-sm text-slate-600">
                Informations scientifiques sur les super-aliments pour optimiser votre santé.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">Catégories</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Micronutrition</li>
                <li>Phytothérapie</li>
                <li>Superfruits</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">À propos</h4>
              <p className="text-sm text-slate-600">
                Toutes les informations sont basées sur des études scientifiques publiées.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-100 text-center text-sm text-slate-500">
            © 2025 SuperAliments. Les liens sont des liens d&apos;affiliation.
          </div>
        </div>
      </footer>
    </div>
  );
}
