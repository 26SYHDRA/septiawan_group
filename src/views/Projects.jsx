import React from "react";
import { MapPin, Building2, Truck, Calendar, X, CheckCircle2, ArrowUpRight } from "lucide-react";
import { mediaMap } from "../assets/mediaMap";

export default function Projects({
  projects,
  filteredProjects,
  projectCategory,
  setProjectCategory,
  activeProject,
  setActiveProject,
}) {
  return (
    <section id="project" className="max-w-7xl mx-auto px-6 py-20 border-b border-slate-800/80">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-amber-400 font-bold text-xs uppercase tracking-widest mb-2">
            {projects.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{projects.title}</h2>
          <p className="text-slate-400 text-sm mt-2">{projects.subtitle}</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          {projects.categories.map((cat, idx) => {
            const value = idx === 0 ? "ALL" : cat;
            const active = projectCategory === value;
            return (
              <button
                type="button"
                key={cat}
                onClick={() => setProjectCategory(value)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-amber-500 text-slate-950"
                    : "bg-[#0f172a] text-slate-300 border border-slate-800 hover:border-amber-500/50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            onClick={() => setActiveProject(project)}
            className="group bg-[#0f172a] border border-slate-800 hover:border-amber-500/60 rounded-2xl overflow-hidden cursor-pointer transition flex flex-col"
          >
            <div className="relative h-56 overflow-hidden bg-slate-900">
              <img
                src={mediaMap[project.imageKey]}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/20 to-transparent" />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="text-[11px] font-bold bg-[#070b14]/85 backdrop-blur-sm text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-md">
                  {project.category}
                </span>
              </div>
              <span className="absolute top-3 right-3 text-[11px] font-semibold bg-emerald-500/20 backdrop-blur-sm text-emerald-300 border border-emerald-500/40 px-2.5 py-1 rounded-md">
                {project.status}
              </span>
            </div>

            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{project.summary}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    {project.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-teal-400" />
                    {project.entity}
                  </span>
                </div>
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  {projects.detailLabel}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal Detail Project */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-[#0f172a] border border-slate-700 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64">
              <img
                src={mediaMap[activeProject.imageKey]}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-black/30" />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close"
                className="absolute top-4 right-4 bg-[#070b14]/80 hover:bg-slate-800 text-white p-2 rounded-full border border-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 left-6 text-xs font-bold bg-amber-500 text-slate-950 px-3 py-1 rounded-md">
                {activeProject.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-extrabold text-white">{activeProject.title}</h3>
              <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                {activeProject.summary}
              </p>

              <div className="grid sm:grid-cols-3 gap-3 my-6">
                <div className="bg-[#070b14] border border-slate-800 rounded-xl p-3">
                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" /> {projects.modalLocation}
                  </p>
                  <p className="text-xs font-semibold text-white mt-1">{activeProject.location}</p>
                </div>
                <div className="bg-[#070b14] border border-slate-800 rounded-xl p-3">
                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-teal-400" /> {projects.modalEntity}
                  </p>
                  <p className="text-xs font-semibold text-white mt-1">{activeProject.entity}</p>
                </div>
                <div className="bg-[#070b14] border border-slate-800 rounded-xl p-3">
                  <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" /> {projects.modalPeriod}
                  </p>
                  <p className="text-xs font-semibold text-white mt-1">{activeProject.period}</p>
                </div>
              </div>

              <div className="bg-[#070b14] border border-slate-800 rounded-xl p-4 mb-5 flex items-center gap-3">
                <Truck className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <p className="text-[11px] text-slate-400">{projects.modalFleet}</p>
                  <p className="text-sm font-semibold text-white">{activeProject.fleet}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-2.5">{projects.modalScope}</h4>
                <ul className="space-y-2">
                  {activeProject.scope.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
