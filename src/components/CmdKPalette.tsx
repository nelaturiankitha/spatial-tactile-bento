import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "../data";

export function CmdKPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const items = [
    { label: "About", shortcut: "⇧⌘⏎", action: () => setOpen(false) },
    { label: "Projects", shortcut: "⇧⌘P", action: () => setOpen(false) },
    { label: "Contact", shortcut: "⇧⌘C", action: () => setOpen(false) },
  ];

  return (
    <>
      <div className="pointer-events-none fixed bottom-14 left-1/2 z-50 -translate-x-1/2">
        <motion.button
          className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-surface-2 text-muted transition hover:border-white/20 hover:text-ink"
          onClick={() => setOpen(true)}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 420, damping: 20 }}
        >
          <svg className="size-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" clipRule="evenodd"/></svg>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="palette-backdrop pointer-events-auto fixed inset-0 z-50 flex items-start justify-center pt-1/3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="palette-scroll max-h-[calc(100vh-2rem)] w-[640px] max-w-full overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-surface-2 p-6 shadow-2xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <svg className="size-5 text-amber-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4z" clipRule="evenodd"/></svg>
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects, skills, people…"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-emerald-400/30 focus:outline-none"
                />
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {items.map((it, i) => (
                  <motion.button
                    key={it.label}
                    onClick={() => {
                      it.action();
                      setActive(i);
                    }}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 420, damping: 20 }}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${active === i ? "bg-white/8" : "hover:bg-white/5"}`}
                  >
                    <span className="text-ink">{it.label}</span>
                    <span className="font-mono text-[0.6rem] text-muted">{it.shortcut}</span>
                  </motion.button>
                ))}
              </div>
              <div className="mt-4 border-t border-white/8 pt-4">
                <p className="text-xs text-muted">Up next</p>
                {PROJECTS.slice(0, 3).map((p) => (
                  <motion.button
                    key={p.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 420, damping: 20 }}
                    className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition hover:bg-white/5"
                  >
                    <span className="font-mono text-[0.55rem] text-muted">{p.title}</span>
                    <span className="text-[0.55rem] text-muted">{p.tech[0]}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
