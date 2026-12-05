import { motion } from "framer-motion";
import { ArrowUpRight, Eye } from "lucide-react";
import type { Project } from "../data/types";
import { ProjectPreview } from "./ProjectPreview";
import { useOpenProject } from "./OverlayContext";

export function ProjectCard({ p, index }: { p: Project; index: number }) {
  const { open } = useOpenProject();

  return (
    <motion.article
      id={p.id}
      layoutId={`project-card-${p.id}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 240, damping: 24 }}
      className="work-card group"
    >
      <div className={`work-card-preview work-card-preview-${index + 1}`}>
        <ProjectPreview id={p.id} />
        <span className="work-card-index">0{index + 1} <i>/ WORK</i></span>
      </div>
      <div className="work-card-content">
        <div className="work-card-meta">
          <span>{p.category}</span>
          <span className="work-card-mark" aria-hidden="true">↗</span>
        </div>
        <h3>{p.title}</h3>
        <p className="work-card-description">{p.description}</p>
        <div className="work-card-tags">
          {p.tech.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="work-card-actions">
          <motion.button
            type="button"
            onClick={() => open(p)}
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 22 }}
          >
            <Eye size={14} /> Case study <ArrowUpRight size={14} />
          </motion.button>
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer">
              Source <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
