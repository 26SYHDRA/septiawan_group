import React from "react";
import { HardHat, Truck, PackageCheck, CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";

const iconMap = {
  "kontraktor-tambang": HardHat,
  "unit-disewakan": Truck,
  "logistik-proyek": PackageCheck,
};

export default function Services({ services, directWaLink }) {
  return (
    <section id="layanan" className="bg-[#0b1120] border-b border-slate-800 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
            {services.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{services.title}</h2>
          <p className="text-slate-400 text-sm md:text-base mt-2 leading-relaxed">
            {services.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {services.items.map((service) => {
            const Icon = iconMap[service.id] || HardHat;
            const isLogistics = service.id === "logistik-proyek";
            return (
              <div
                key={service.id}
                className={`bg-[#0f172a] border rounded-2xl p-7 flex flex-col justify-between transition ${
                  isLogistics
                    ? "border-slate-800 hover:border-teal-500/60"
                    : "border-slate-800 hover:border-amber-500/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
                        isLogistics
                          ? "bg-teal-500/10 border-teal-500/30 text-teal-400"
                          : "bg-amber-500/10 border-amber-500/30 text-amber-400"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400 bg-[#070b14] border border-slate-800 px-2.5 py-1 rounded-md">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">{service.subtitle}</p>
                  <p
                    className={`text-xs font-semibold mt-2 ${
                      isLogistics ? "text-teal-400" : "text-amber-400"
                    }`}
                  >
                    {services.executorLabel}: {service.entity}
                  </p>

                  <p className="text-sm text-slate-400 leading-relaxed mt-4">
                    {service.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-800 space-y-2">
                    {service.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isLogistics ? "text-teal-400" : "text-amber-400"
                          }`}
                        />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={service.ctaHref}
                  className={`mt-6 w-full font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 transition ${
                    isLogistics
                      ? "bg-teal-600/20 hover:bg-teal-500 text-teal-300 hover:text-slate-950 border border-teal-500/40"
                      : "bg-slate-800 hover:bg-amber-500 text-white hover:text-slate-950"
                  }`}
                >
                  {service.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Ringkasan Unit Disewakan (tanpa harga & tanpa kalkulator) */}
        <div
          id="unit-sewa"
          className="mt-10 bg-[#0f172a] border border-amber-500/30 rounded-2xl p-6 md:p-8 scroll-mt-28"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-xl md:text-2xl font-extrabold text-white">
                {services.rentalStripTitle}
              </h3>
              <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                {services.rentalStripDesc}
              </p>
            </div>
            <a
              href={directWaLink}
              target="_blank"
              rel="noreferrer"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition shrink-0 w-fit"
            >
              <MessageCircle className="w-4 h-4" />
              {services.rentalStripCta}
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {services.rentalStripUnits.map((unit, idx) => (
              <div
                key={idx}
                className="bg-[#070b14] border border-slate-800 rounded-xl p-4 flex items-start gap-3"
              >
                <Truck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-white">{unit.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{unit.spec}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
