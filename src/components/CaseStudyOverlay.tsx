import { motion } from "framer-motion";
import { Eye, X } from "lucide-react";
import type { Project } from "../data/types";

const ACCENTS: Record<string, string> = {
  emerald: "var(--color-emerald-400)",
  sky: "var(--color-sky-400)",
  amber: "var(--color-amber-400)",
  violet: "var(--color-violet-400)",
  rose: "var(--color-rose-400)",
  slate: "var(--color-slate-400)",
};

export function CaseStudyOverlay({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="case-study fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-surface-1 p-0 text-ink"
      data-lenis-prevent
    >
      <motion.button
        type="button"
        onClick={onClose}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 420, damping: 20 }}
        className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-surface-2 text-muted transition hover:bg-white/8 hover:text-ink"
        aria-label="Close case study"
      >
        <X className="size-4" />
      </motion.button>

      <motion.div layoutId={`project-card-${project.id}`} className="relative my-8 w-full max-w-3xl self-center">
        <div className="rounded-2xl border border-white/10 bg-surface-2 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted">{project.category}</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-black">{project.title}</h2>
              <p className="mt-2 text-sm text-muted">{project.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((t) => <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-[0.65rem] font-semibold text-muted">{t}</span>)}
              </div>
            </div>
            <div className="flex gap-2">
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg bg-emerald-400/15 px-3.5 py-2 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-400/25"><Eye className="size-3.5" /> Live demo</a>}
              {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-muted transition hover:border-white/20 hover:text-ink"><svg className="size-3.5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a7 7 0 0 0-7 7c0 2.2.9 4.1 2.3 5.4.3.2.4.5.3.8l-.5 1.5a.5.5 0 0 0 .1.5l1.5.5c.3.1.6.2.9.2.6 0 1.1-.4 1.3-1 .2-.6.2-1.3.1-2-.3-1.5-1-3-2.1-4.1a16.3 16.3 0 0 1 3.4-5.9 13 13 0 0 1 5.3-1.4c3.9 0 7.1 3.2 7.1 7.1 0 2.4-.9 4.6-2.4 6.2l.5 1.5c.1.3.4.5.7.4.5-.1 1-.4 1.4-.9.3-.4.5-.9.5-1.4v-1.2c.2-.5.1-1-.2-1.4-.4-.6-1.1-.9-1.8-.9z"/></svg> Code</a>}
            </div>
          </div>

          <div className="mt-6 border-t border-white/8 pt-5">
            {project.caseStudy.map((sec) => (
              <div key={sec.heading} className="mb-4 last:mb-0">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-muted" style={{ color: ACCENTS[project.tags[0]?.tone ?? "slate"] }}><span className="h-1 w-1 rounded-full bg-current" />{sec.heading}</h3>
                <p className="mt-1.5 leading-relaxed text-ink/85">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="mt-auto flex items-center justify-center gap-3 pb-6">
        <span className="text-xs text-muted">{project.title}</span>
        <span className="text-xs text-muted">·</span>
        <span className="text-xs text-muted">{project.tech.length} tech tags</span>
      </div>
    </motion.div>
  );
}
