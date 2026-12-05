import { useState } from "react";
import { Eye } from "lucide-react";
import type { Project } from "../data/types";
import { ProjectPreview } from "./ProjectPreview";
import { useOpenProject } from "./OverlayContext";

export function ProjectCard({ p }: { p: Project }) {
  const [hovered, setHovered] = useState(false);
  const { open } = useOpenProject();

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface-2 transition duration-300 hover:border-white/15 hover:shadow-xl hover:shadow-white/5"
      style={{ transform: hovered ? "perspective(1200px) rotateX(3deg) rotateY(3deg)" : "none", transition: "transform 0.25s ease, box-shadow 0.25s ease" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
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
          <button type="button" onClick={() => open(p)} className="flex items-center gap-1.5 rounded-lg bg-emerald-400/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-400/25"><Eye className="size-3.5" /> Case study</button>
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-muted transition hover:border-white/20 hover:text-ink">Code</a>}
        </div>
      </div>
    </div>
  );
}
