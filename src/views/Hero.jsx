import React from "react";
import { ChevronRight, ArrowRight } from "lucide-react";
import { mediaMap } from "../assets/mediaMap";

export default function Hero({
  companyInfo,
  slides,
  activeSlideIndex,
  setActiveSlideIndex,
  setHeroPaused,
}) {
  const slide = slides[activeSlideIndex] || slides[0];

  return (
    <section
      id="home"
      onMouseEnter={() => setHeroPaused(true)}
      onMouseLeave={() => setHeroPaused(false)}
      className="relative bg-[#070b14] border-b border-slate-800/80 overflow-hidden"
    >
      {/* Background Split Diagonal Layout (gaya edco.id) */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex flex-col lg:flex-row">
        {/* Kiri: Dark Navy Content Panel */}
        <div className="relative z-10 w-full lg:w-[54%] bg-dot-grid flex items-center">
          <div className="w-full max-w-2xl ml-auto px-6 sm:px-10 lg:pl-12 lg:pr-16 py-14 lg:py-20 animate-fade-in" key={slide.id}>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-amber-400/90 mb-5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              {companyInfo.name}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black leading-[1.02] tracking-tight text-white uppercase">
              {slide.titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>

            {/* Garis Emas Tebal khas edco.id */}
            <div className="w-full max-w-md h-1.5 bg-amber-500 my-6 rounded-full" />

            <p className="text-slate-300 text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-lg mb-8">
              {slide.desc}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={slide.ctaHref}
                className="border-2 border-amber-500 bg-amber-500 hover:bg-amber-400 hover:border-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm tracking-wider uppercase px-6 py-3 rounded-md inline-flex items-center gap-2 transition shadow-lg shadow-amber-500/20"
              >
                {slide.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={slide.ctaSecondaryHref}
                className="border border-slate-600 hover:border-amber-400 text-slate-200 hover:text-amber-400 font-bold text-xs sm:text-sm tracking-wider uppercase px-6 py-3 rounded-md inline-flex items-center gap-2 transition"
              >
                {slide.ctaSecondary}
              </a>
            </div>
          </div>
        </div>

        {/* Kanan: Diagonal Photo Panel */}
        <div className="relative w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%] h-72 sm:h-96 lg:h-full hero-diagonal-clip overflow-hidden bg-slate-900">
          {slides.map((s, idx) => (
            <img
              key={s.id}
              src={mediaMap[s.imageKey]}
              alt={s.tabLabel}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                idx === activeSlideIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
            />
          ))}
          {/* Subtle dark tint so it blends seamlessly with the dark navy theme */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/80 via-[#070b14]/15 to-transparent lg:bg-gradient-to-r lg:from-[#070b14]/55 lg:via-transparent lg:to-[#070b14]/25" />

          {/* Diagonal golden accent stripe */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-1 bg-amber-500/70" />
        </div>

        {/* Bottom-right Slider Switcher Cards (persis edco.id) */}
        <div className="relative lg:absolute lg:bottom-0 lg:right-0 z-20 flex flex-wrap lg:flex-nowrap border-t lg:border-t-0 border-slate-800">
          {slides.map((s, idx) => {
            const isActive = idx === activeSlideIndex;
            return (
              <button
                type="button"
                key={s.id}
                onClick={() => setActiveSlideIndex(idx)}
                className={`flex-1 lg:flex-none lg:w-44 px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-2 transition cursor-pointer border-r last:border-r-0 border-slate-800/80 ${
                  isActive
                    ? "bg-amber-500 text-slate-950 font-extrabold"
                    : "bg-[#0f172a]/90 backdrop-blur-md text-slate-200 hover:bg-slate-800/95 font-semibold"
                }`}
              >
                <span className="text-[11px] sm:text-xs leading-tight">{s.tabLabel}</span>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${isActive ? "text-slate-950" : "text-amber-400"}`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
