import React from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import logoSg from "../assets/logo-septiawan.png";

export default function Footer({ companyInfo, navLinks, subsidiaries, footer, directWaLink }) {
  return (
    <>
      <footer className="border-t border-slate-800 bg-[#05080f] pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Kolom 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-xl px-3 py-2 inline-block shadow-md">
              <img
                src={logoSg}
                alt="PT. Septiawan Group - Hauling & Logistics"
                className="h-9 w-auto object-contain"
              />
            </div>
            <div>
              <p className="font-extrabold text-lg text-white">
                PT. SEPTIAWAN <span className="text-amber-400">GROUP</span>
              </p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{footer.desc}</p>
            </div>
          </div>

          {/* Kolom 2: Navigasi */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {footer.navHeading}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-amber-400 transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Anak Perusahaan */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {footer.subsidiaryHeading}
            </h4>
            <ul className="space-y-3 text-sm">
              {subsidiaries.map((sub) => (
                <li key={sub.id}>
                  <p className="font-semibold text-slate-200">{sub.name}</p>
                  <p className="text-xs text-slate-400">{sub.sector}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 4: Kontak */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              {footer.contactHeading}
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{companyInfo.address}</span>
              </li>
              <li>
                <a
                  href={companyInfo.phoneHref}
                  className="flex items-center gap-2.5 hover:text-amber-400 transition"
                >
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{companyInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-2.5 hover:text-amber-400 transition break-all"
                >
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{companyInfo.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <p>
            © 2026 {companyInfo.shortName}. {footer.copyright}
          </p>
          <p>Pekanbaru, Riau — Indonesia</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={directWaLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline font-bold text-sm pr-1">{footer.waFloat}</span>
      </a>
    </>
  );
}
