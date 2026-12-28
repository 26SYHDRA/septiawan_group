import React from "react";
import { FileText, MessageCircle, MapPin, Phone, Mail, Clock, Building2 } from "lucide-react";

export default function RfqForm({
  companyInfo,
  contact,
  operatingHours,
  rfqForm,
  handleRfqChange,
  handleRfqSubmit,
}) {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-20">
      <div className="max-w-2xl mb-12">
        <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
          {contact.eyebrow}
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">{contact.title}</h2>
        <p className="text-slate-400 text-sm mt-2">{contact.subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Kiri: Info Kantor & Peta */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {contact.addressLabel}
                </p>
                <p className="text-sm text-white font-medium mt-1 leading-relaxed">
                  {companyInfo.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {contact.phoneLabel}
                </p>
                <a
                  href={companyInfo.phoneHref}
                  className="text-sm text-white font-semibold mt-1 inline-block hover:text-amber-400 transition"
                >
                  {companyInfo.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {contact.emailLabel}
                </p>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-sm text-white font-semibold mt-1 inline-block hover:text-amber-400 transition break-all"
                >
                  {companyInfo.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-teal-400 uppercase tracking-wider">
                  {contact.hoursLabel}
                </p>
                <p className="text-sm text-slate-300 mt-1">{operatingHours}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-start gap-3">
              <Building2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-400 leading-relaxed">{contact.groupNote}</p>
            </div>
          </div>

          {/* Embedded Google Maps Pekanbaru */}
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl overflow-hidden h-64">
            <iframe
              title="Lokasi Kantor PT. Septiawan Group Pekanbaru"
              src={companyInfo.mapEmbedUrl}
              className="w-full h-full border-0 grayscale-[20%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Kanan: Formulir RFQ */}
        <div className="lg:col-span-7 bg-[#0f172a] border border-slate-800 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-6 h-6 text-amber-400" />
            <h3 className="text-xl md:text-2xl font-extrabold text-white">{contact.formTitle}</h3>
          </div>
          <p className="text-slate-400 text-sm mb-7">{contact.formSubtitle}</p>

          <form onSubmit={handleRfqSubmit} className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">{contact.fields.company}</label>
              <input
                type="text"
                name="companyName"
                required
                value={rfqForm.companyName}
                onChange={handleRfqChange}
                placeholder={contact.fields.companyPh}
                className="w-full bg-[#070b14] border border-slate-700 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">{contact.fields.pic}</label>
              <input
                type="text"
                name="picName"
                required
                value={rfqForm.picName}
                onChange={handleRfqChange}
                placeholder={contact.fields.picPh}
                className="w-full bg-[#070b14] border border-slate-700 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">{contact.fields.phone}</label>
              <input
                type="tel"
                name="phone"
                required
                value={rfqForm.phone}
                onChange={handleRfqChange}
                placeholder={contact.fields.phonePh}
                className="w-full bg-[#070b14] border border-slate-700 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">{contact.fields.service}</label>
              <select
                name="serviceType"
                value={rfqForm.serviceType || contact.fields.serviceOptions[0]}
                onChange={handleRfqChange}
                className="w-full bg-[#070b14] border border-slate-700 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-white outline-none"
              >
                {contact.fields.serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">
                {contact.fields.location}
              </label>
              <input
                type="text"
                name="location"
                required
                value={rfqForm.location}
                onChange={handleRfqChange}
                placeholder={contact.fields.locationPh}
                className="w-full bg-[#070b14] border border-slate-700 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-white outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">
                {contact.fields.startDate}
              </label>
              <input
                type="date"
                name="startDate"
                value={rfqForm.startDate}
                onChange={handleRfqChange}
                className="w-full bg-[#070b14] border border-slate-700 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-white outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-slate-300 mb-1.5">{contact.fields.notes}</label>
              <textarea
                name="notes"
                rows="4"
                value={rfqForm.notes}
                onChange={handleRfqChange}
                placeholder={contact.fields.notesPh}
                className="w-full bg-[#070b14] border border-slate-700 focus:border-amber-500 rounded-lg px-3.5 py-2.5 text-white outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <MessageCircle className="w-5 h-5" />
                {contact.submitBtn}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
