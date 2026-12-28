import React, { useState, useRef, useEffect } from "react";
import {
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Search,
  Globe,
} from "lucide-react";
import logoSg from "../assets/logo-septiawan.png";

export default function Navbar({ companyInfo, navLinks, t, lang, setLang, onOpenSearch }) {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(true);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Top Info Bar (seperti edco.id) */}
      <div className="bg-[#05080f] border-b border-slate-800/80 text-[11px] sm:text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={companyInfo.phoneHref}
              className="flex items-center gap-1.5 hover:text-amber-400 transition"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{companyInfo.phone}</span>
            </a>
            <a
              href={`mailto:${companyInfo.email}`}
              className="flex items-center gap-1.5 hover:text-amber-400 transition"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{companyInfo.email}</span>
            </a>
            <span className="hidden md:flex items-center gap-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{companyInfo.address}</span>
            </span>
          </div>

          {/* Language Switcher (ID / EN) */}
          <div className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <div className="inline-flex bg-[#0f172a] border border-slate-800 rounded-md p-0.5">
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`px-2 py-0.5 rounded text-[11px] font-bold transition cursor-pointer ${
                  lang === "id"
                    ? "bg-amber-500 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-0.5 rounded text-[11px] font-bold transition cursor-pointer ${
                  lang === "en"
                    ? "bg-amber-500 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-[#0b1120]/95 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-3 shrink-0 group">
            <div className="bg-white rounded-lg px-2.5 py-1.5 shadow-md shadow-black/30 ring-1 ring-white/20">
              <img
                src={logoSg}
                alt="PT. Septiawan Group - Hauling & Logistics"
                className="h-8 w-auto object-contain"
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-6 text-[13px] font-semibold text-slate-200">
            {navLinks.map((link) => {
              if (link.children) {
                return (
                  <div key={link.label} ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((v) => !v)}
                      className="flex items-center gap-1 hover:text-amber-400 transition whitespace-nowrap cursor-pointer py-2"
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          dropdownOpen ? "rotate-180 text-amber-400" : ""
                        }`}
                      />
                    </button>
                    {dropdownOpen && (
                      <div className="absolute left-0 top-full mt-1 w-72 bg-[#0f172a] border border-slate-700/80 rounded-xl shadow-2xl p-2 animate-fade-in">
                        {link.children.map((child) => (
                          <a
                            key={child.href}
                            href={child.href}
                            onClick={() => setDropdownOpen(false)}
                            className="block rounded-lg p-3 hover:bg-slate-800/80 transition group"
                          >
                            <p className="text-sm font-semibold text-white group-hover:text-amber-400 transition">
                              {child.label}
                            </p>
                            <p className="text-[11px] font-normal text-slate-400 mt-0.5">
                              {child.desc}
                            </p>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-amber-400 transition whitespace-nowrap py-2"
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t.nav.searchAria}
              className="p-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-amber-400 transition cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <a
              href="#contact"
              className="hidden md:flex bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl items-center gap-1.5 transition shadow-lg shadow-amber-500/20 whitespace-nowrap"
            >
              {t.nav.cta}
              <ChevronRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="xl:hidden p-2 text-slate-300 hover:text-amber-400 cursor-pointer"
              aria-label="Menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {open && (
          <div className="xl:hidden bg-[#0b1120] border-t border-slate-800 px-6 py-4 space-y-2 animate-fade-in">
            {navLinks.map((link) => {
              if (link.children) {
                return (
                  <div key={link.label} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setMobileServiceOpen((v) => !v)}
                      className="w-full flex items-center justify-between text-sm font-medium text-slate-200 hover:text-amber-400 py-1.5 cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileServiceOpen ? "rotate-180 text-amber-400" : ""
                        }`}
                      />
                    </button>
                    {mobileServiceOpen && (
                      <div className="pl-4 border-l border-slate-800 space-y-1.5 pb-1">
                        {link.children.map((child) => (
                          <a
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="block text-xs text-slate-300 hover:text-amber-400 py-1"
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm font-medium text-slate-200 hover:text-amber-400 py-1.5"
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 w-full bg-amber-500 text-slate-950 font-bold text-sm px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5"
            >
              {t.nav.cta}
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
