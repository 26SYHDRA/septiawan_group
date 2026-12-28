import React from "react";
import { ShieldCheck } from "lucide-react";

export default function SafetyHSE({ hse }) {
  return (
    <section id="k3" className="max-w-7xl mx-auto px-6 py-20 border-b border-slate-800/80">
      <div className="max-w-2xl mb-12">
        <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
          {hse.eyebrow}
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">{hse.title}</h2>
        <p className="text-slate-400 text-sm mt-2">{hse.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {hse.items.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#0f172a] border border-slate-800 hover:border-amber-500/40 p-6 rounded-2xl transition"
          >
            <ShieldCheck className="w-9 h-9 text-amber-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
