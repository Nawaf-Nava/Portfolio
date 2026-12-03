"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, LockKeyhole } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import projects from "@/data/projects.json";

const statusStyles: Record<string, string> = {
  development: "border-amber-400/40 text-amber-200 bg-amber-950/70",
  restricted: "border-red-500/50 text-red-200 bg-red-950/80",
  testing: "border-cyan-400/40 text-cyan-200 bg-cyan-950/70",
  available: "border-emerald-400/40 text-emerald-200 bg-emerald-950/70",
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-5 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Selected Work" title="Projects" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="cyber-card overflow-hidden group"
            >
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-slate-950">
                <Image
                  src={project.image}
                  alt={`${project.title} project cover`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-5 font-hack text-[11px] uppercase tracking-[0.3em] text-white/80 drop-shadow">
                  {project.category}
                </span>
              </div>

              <div
                className={`relative flex min-h-11 items-center justify-center overflow-hidden border-y px-4 py-2 text-center font-hack text-xs font-bold tracking-[0.12em] ${statusStyles[project.statusType] ?? "border-white/15 text-white/80 bg-slate-950/80"}`}
                role="status"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.13]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, currentColor 0, currentColor 7px, transparent 7px, transparent 17px)",
                  }}
                />
                <span className="relative z-10">{project.status}</span>
              </div>

              <div className="p-6">
                <h3 className="font-display font-bold text-lg mb-2 neon-text-cyan">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full text-[11px] font-hack border border-white/15 text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {project.disabled ? (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-hack uppercase tracking-wider text-white/35 opacity-60"
                  >
                    <LockKeyhole size={14} />
                    غير متاح حالياً
                  </button>
                ) : (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-neon-red px-4 py-2.5 text-xs font-hack uppercase tracking-wider transition-shadow hover:shadow-[0_0_16px_rgba(255,0,60,0.6)]"
                  >
                    <ExternalLink size={14} />
                    {project.id === "sercal" ? "يمكنك الزيارة فقط" : "فتح المشروع"}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
