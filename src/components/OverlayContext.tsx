import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import type { Project } from "../data/types";
import { CaseStudyOverlay } from "./CaseStudyOverlay";

interface OverlayCtxValue {
  open: (project: Project) => void;
  close: () => void;
}

const OverlayCtx = createContext<OverlayCtxValue | null>(null);

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [project, setProject] = useState<Project | null>(null);
  const open = useCallback((p: Project) => setProject(p), []);
  const close = useCallback(() => setProject(null), []);

  return (
    <OverlayCtx.Provider value={{ open, close }}>
      {children}
      <AnimatePresence initial={false}>
        {project && <CaseStudyOverlay key={project.id} project={project} onClose={close} />}
      </AnimatePresence>
    </OverlayCtx.Provider>
  );
}

export function useOpenProject(): OverlayCtxValue {
  const ctx = useContext(OverlayCtx);
  if (!ctx) throw new Error("useOpenProject must be used within OverlayProvider");
  return ctx;
}