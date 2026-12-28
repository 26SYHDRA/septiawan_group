import React from "react";
import { MapPin, ZoomIn, X } from "lucide-react";
import { mediaMap } from "../assets/mediaMap";

export default function Gallery({
  gallery,
  filteredGallery,
  galleryAlbum,
  setGalleryAlbum,
  activeGalleryItem,
  setActiveGalleryItem,
}) {
  return (
    <section id="galeri" className="max-w-7xl mx-auto px-6 py-20 border-b border-slate-800/80">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
            {gallery.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{gallery.title}</h2>
          <p className="text-slate-400 text-sm mt-2">{gallery.subtitle}</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          {gallery.albums.map((album, idx) => {
            const value = idx === 0 ? "ALL" : album;
            const active = galleryAlbum === value;
            return (
              <button
                type="button"
                key={album}
                onClick={() => setGalleryAlbum(value)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-amber-500 text-slate-950"
                    : "bg-[#0f172a] text-slate-300 border border-slate-800 hover:border-amber-500/50"
                }`}
              >
                {album}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGallery.map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => setActiveGalleryItem(item)}
            className="group text-left bg-[#0f172a] border border-slate-800 hover:border-amber-500/60 rounded-2xl overflow-hidden transition cursor-pointer"
          >
            <div className="relative h-52 overflow-hidden bg-slate-900">
              <img
                src={mediaMap[item.imageKey]}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <span className="bg-[#070b14]/85 text-amber-400 border border-amber-500/40 p-3 rounded-full">
                  <ZoomIn className="w-5 h-5" />
                </span>
              </div>
              <span className="absolute top-3 left-3 text-[10px] font-bold bg-[#070b14]/85 backdrop-blur-sm text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-md">
                {item.album}
              </span>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                {item.location} · {item.date}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeGalleryItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveGalleryItem(null)}
        >
          <div
            className="bg-[#0f172a] border border-slate-700 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black">
              <img
                src={mediaMap[activeGalleryItem.imageKey]}
                alt={activeGalleryItem.title}
                className="w-full max-h-[65vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setActiveGalleryItem(null)}
                aria-label="Close"
                className="absolute top-4 right-4 bg-[#070b14]/80 hover:bg-slate-800 text-white p-2 rounded-full border border-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[11px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30 px-2.5 py-0.5 rounded-md">
                  {activeGalleryItem.album}
                </span>
                <span className="text-xs text-slate-400">
                  {activeGalleryItem.location} · {activeGalleryItem.date}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">{activeGalleryItem.title}</h3>
              <p className="text-sm text-slate-400 mt-1.5">{activeGalleryItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
