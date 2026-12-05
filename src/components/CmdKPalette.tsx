import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "../data";
import { useOpenProject } from "./OverlayContext";

const NAVIGATION = [
  { label: "Home", href: "#top", terms: "intro start" },
  { label: "Selected work", href: "#work", terms: "projects portfolio" },
  { label: "About", href: "#about", terms: "profile skills" },
  { label: "Experience", href: "#experience", terms: "career education" },
  { label: "Contact", href: "#contact", terms: "email hello" },
];

export function CmdKPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { open: openProject } = useOpenProject();
  const normalizedQuery = query.trim().toLowerCase();

  const navigationResults = useMemo(
    () => NAVIGATION.filter((item) => `${item.label} ${item.terms}`.toLowerCase().includes(normalizedQuery)),
    [normalizedQuery],
  );
  const projectResults = useMemo(
    () => PROJECTS.filter((project) =>
      `${project.title} ${project.category} ${project.description} ${project.tech.join(" ")}`
        .toLowerCase()
        .includes(normalizedQuery)),
    [normalizedQuery],
  );

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setQuery("");
        setOpen((isOpen) => !isOpen);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const showPalette = () => {
    setQuery("");
    setOpen(true);
  };

  const hidePalette = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <motion.button
        ref={triggerRef}
        type="button"
        className="command-trigger"
        onClick={showPalette}
        aria-label="Open quick navigation"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Control+K Meta+K"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
      >
        <span className="command-trigger-mark" aria-hidden="true">⌕</span>
        <span className="command-trigger-label">Quick find</span>
        <kbd>⌘K</kbd>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="command-backdrop"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) hidePalette();
            }}
          >
            <motion.section
              className="command-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="command-title"
              initial={{ opacity: 0, y: 16, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.99 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
            >
              <div className="command-search">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path d="m16 16 4.5 4.5" />
                </svg>
                <input
                  ref={inputRef}
                  id="command-title"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Find a section or project…"
                  aria-label="Search navigation and projects"
                />
                <kbd>ESC</kbd>
              </div>

              {navigationResults.length > 0 && (
                <div className="command-results">
                  <p className="command-section-label">Navigate</p>
                  {navigationResults.map((item) => (
                    <a className="command-result" href={item.href} key={item.label} onClick={hidePalette}>
                      <span>{item.label}</span>
                      <kbd>↵</kbd>
                    </a>
                  ))}
                </div>
              )}

              {projectResults.length > 0 && (
                <div className="command-results">
                  <p className="command-section-label">Selected projects</p>
                  {projectResults.map((project) => (
                    <button
                      className="command-result command-project"
                      type="button"
                      key={project.id}
                      onClick={() => {
                        hidePalette();
                        openProject(project);
                      }}
                    >
                      <span>
                        <strong>{project.title}</strong>
                        <small>{project.tech.slice(0, 3).join(" · ")}</small>
                      </span>
                      <kbd>↵</kbd>
                    </button>
                  ))}
                </div>
              )}

              {navigationResults.length === 0 && projectResults.length === 0 && (
                <p className="command-empty">No matches. Try a project name, skill, or section.</p>
              )}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
