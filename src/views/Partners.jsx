import React from "react";
import { Handshake, ArrowRight } from "lucide-react";

export default function Partners({ partners }) {
  return (
    <section id="mitra" className="bg-[#0b1120] border-b border-slate-800 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
              {partners.eyebrow}
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">{partners.title}</h2>
            <p className="text-slate-400 text-sm mt-2 max-w-2xl">{partners.subtitle}</p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition w-fit"
          >
            <Handshake className="w-4 h-4" />
            {partners.cta}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.items.map((partner, idx) => (
            <div
              key={idx}
              className="bg-[#070b14] border border-slate-800 hover:border-amber-500/50 rounded-2xl p-5 flex flex-col items-center justify-center text-center transition group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0f172a] border border-slate-700 group-hover:border-amber-500/50 flex items-center justify-center font-extrabold text-sm text-amber-400 mb-3 transition">
                {partner.code}
              </div>
              <p className="text-xs font-bold text-white leading-snug">{partner.name}</p>
              <p className="text-[11px] text-slate-400 mt-1">{partner.sector}</p>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-slate-500 mt-5 text-center">{partners.note}</p>
      </div>
    </section>
  );
}
