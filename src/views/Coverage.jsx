import React from "react";
import { MapPin } from "lucide-react";

export default function Coverage({ coverage }) {
  return (
    <section id="area" className="bg-[#0b1120] border-b border-slate-800 py-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
            {coverage.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">{coverage.title}</h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">{coverage.desc}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {coverage.regions.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#070b14] border border-slate-800 hover:border-amber-500/40 p-4 rounded-xl flex items-start gap-3 transition"
            >
              <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">{item.region}</h4>
                <p className="text-xs text-slate-400 mt-1">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
