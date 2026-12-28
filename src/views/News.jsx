import React from "react";
import { Calendar, Clock, ArrowRight, X } from "lucide-react";
import { mediaMap } from "../assets/mediaMap";

export default function News({ news, activeArticle, setActiveArticle }) {
  return (
    <section id="berita" className="bg-[#0b1120] border-b border-slate-800 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
            {news.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{news.title}</h2>
          <p className="text-slate-400 text-sm mt-2">{news.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.items.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group bg-[#0f172a] border border-slate-800 hover:border-amber-500/60 rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer transition"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={mediaMap[article.imageKey]}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 text-[11px] font-bold bg-[#070b14]/85 backdrop-blur-sm text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-md">
                    {article.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-teal-400" />
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-amber-400 transition">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">{article.excerpt}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">
                  {news.readMore}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-[#0f172a] border border-slate-700 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <img
                src={mediaMap[activeArticle.imageKey]}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-black/30" />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close"
                className="absolute top-4 right-4 bg-[#070b14]/80 hover:bg-slate-800 text-white p-2 rounded-full border border-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 left-6 text-[11px] font-bold bg-amber-500 text-slate-950 px-2.5 py-1 rounded-md">
                {activeArticle.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  {activeArticle.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-teal-400" />
                  {activeArticle.readTime}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-white leading-snug mb-5">
                {activeArticle.title}
              </h3>
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                {activeArticle.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
