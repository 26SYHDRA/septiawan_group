import React, { useEffect, useRef } from "react";
import { Search, X, ArrowRight } from "lucide-react";

export default function SearchModal({
  isOpen,
  onClose,
  search,
  searchQuery,
  setSearchQuery,
  searchResults,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#0f172a] border border-slate-700 rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
          <Search className="w-5 h-5 text-amber-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={search.placeholder}
            className="w-full bg-transparent text-white text-sm placeholder:text-slate-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-3">
          {!searchQuery.trim() ? (
            <p className="text-xs text-slate-500 text-center py-6">{search.hint}</p>
          ) : searchResults.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-6">
              {search.empty} &ldquo;{searchQuery}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-1">
              {searchResults.map((res, idx) => (
                <li key={idx}>
                  <a
                    href={res.href}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-slate-800/80 transition group"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                        {res.type}
                      </span>
                      <p className="text-sm font-semibold text-white group-hover:text-amber-400 transition">
                        {res.title}
                      </p>
                      <p className="text-xs text-slate-400">{res.desc}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
