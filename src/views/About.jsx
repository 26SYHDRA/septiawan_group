import React from "react";
import { Building2, CheckCircle2, Target, Compass } from "lucide-react";

export default function About({ about }) {
  return (
    <section id="tentang" className="max-w-7xl mx-auto px-6 py-20 border-b border-slate-800/80">
      {/* Intro & Stats */}
      <div className="grid lg:grid-cols-12 gap-10 items-center mb-16">
        <div className="lg:col-span-5">
          <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
            {about.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">{about.title}</h2>
          <p className="text-slate-400 leading-relaxed text-sm md:text-base">{about.desc}</p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {about.stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#0f172a] border border-slate-800 hover:border-amber-500/40 rounded-2xl p-5 transition"
            >
              <p className="text-2xl md:text-3xl font-extrabold text-amber-400">{stat.value}</p>
              <p className="text-xs font-bold text-white mt-1">{stat.label}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Visi & Misi */}
      <div className="grid md:grid-cols-2 gap-6 mb-16">
        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 md:p-7">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">{about.visionTitle}</h3>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">{about.visionDesc}</p>
        </div>

        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 md:p-7">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">{about.missionTitle}</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-400">
            {about.missionItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 2 Kartu Anak Perusahaan di bawah profil PT. Septiawan Group */}
      <div>
        <div className="mb-8">
          <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
            {about.subsidiariesEyebrow}
          </p>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white">
            {about.subsidiariesTitle}
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {about.subsidiaries.map((entity) => {
            const isTeal = entity.accent === "teal";
            return (
              <div
                key={entity.id}
                className={`bg-[#0f172a] border rounded-2xl p-6 md:p-7 flex flex-col justify-between transition ${
                  isTeal
                    ? "border-slate-800 hover:border-teal-500/60"
                    : "border-slate-800 hover:border-amber-500/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-md border ${
                        isTeal
                          ? "bg-teal-500/10 text-teal-300 border-teal-500/30"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                      }`}
                    >
                      {entity.role}
                    </span>
                    <Building2
                      className={`w-5 h-5 ${isTeal ? "text-teal-400" : "text-amber-400"}`}
                    />
                  </div>
                  <h4 className="text-xl md:text-2xl font-extrabold text-white">{entity.name}</h4>
                  <p
                    className={`text-xs font-semibold mt-1 ${
                      isTeal ? "text-teal-400" : "text-amber-400"
                    }`}
                  >
                    {entity.sector}
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed mt-3">{entity.desc}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800 grid sm:grid-cols-3 gap-2">
                  {entity.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-slate-300">
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isTeal ? "text-teal-400" : "text-amber-400"
                        }`}
                      />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
