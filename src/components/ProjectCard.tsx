import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import type { Project } from "../data/types";
import { ProjectPreview } from "./ProjectPreview";
import { useOpenProject } from "./OverlayContext";

export function ProjectCard({ p }: { p: Project }) {
  const { open } = useOpenProject();

  return (
    <motion.article
      layoutId={`project-card-${p.id}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      whileHover={{ y: -3, rotateX: 3, rotateY: 3 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ transformPerspective: 1200 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface-2 transition duration-300 hover:border-white/15 hover:shadow-xl hover:shadow-white/5"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl">
        <div className="preview-canvas absolute inset-0">
          <ProjectPreview id={p.id} />
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-black tracking-tight">{p.title}</h3>
        <p className="mt-1 text-xs text-muted leading-relaxed">{p.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.tech.map((t) => <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-[0.6rem] font-semibold text-muted">{t}</span>)}
        </div>
        <div className="mt-3 flex gap-2">
          <motion.button
            type="button"
            onClick={() => open(p)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 20 }}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-400/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-400/25"
          >
            <Eye className="size-3.5" /> Case study
          </motion.button>
          {p.github && (
            <motion.a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-muted transition hover:border-white/20 hover:text-ink"
            >
              Code
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
