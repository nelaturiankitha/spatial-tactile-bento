import { useEffect } from "react";
import Lenis from "lenis";
import { LayoutGroup, MotionConfig, motion } from "framer-motion";
import { ThemeProvider } from "./ThemeContext";
import { ToastProvider } from "./ToastContext";
import { NoiseOverlay } from "./components/NoiseOverlay";
import { CursorSpotlight } from "./components/CursorSpotlight";
import { TelemetryTile } from "./components/TelemetryTile";
import { IdentityTile } from "./components/IdentityTile";
import { ExperienceTile } from "./components/ExperienceTile";
import { ProjectCard } from "./components/ProjectCard";
import { CmdKPalette } from "./components/CmdKPalette";
import { Dock } from "./components/Dock";
import { OverlayProvider } from "./components/OverlayContext";
import { PROJECTS, PROFILE } from "./data";

export default function App() {

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      autoRaf: true,
      allowNestedScroll: true,
      respectReducedMotion: true,
    });
    return () => lenis.destroy();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <LayoutGroup id="portfolio">
    <OverlayProvider>
    <ThemeProvider>
      <ToastProvider>
        <NoiseOverlay />
        <CursorSpotlight />
        <div className="flex min-h-screen flex-col relative overflow-x-clip">
          <main className="relative z-10 flex flex-1 flex-col px-4 pb-6 sm:px-6">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
              <motion.section
                id="top"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ type: "spring", stiffness: 240, damping: 24 }}
                className="bento-top relative mx-auto w-full max-w-6xl"
              >
                <IdentityTile />
                <TelemetryTile />
                <div className="relative z-10 flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">Hero · Personal</p>
                    <h1 className="mb-2 text-4xl font-black tracking-tight sm:text-6xl">{PROFILE.name}</h1>
                    <p className="text-base sm:text-xl text-muted leading-relaxed">{PROFILE.tagline}</p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                    <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-2.5 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-400/25">
                      <svg className="size-4" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.884l7.997-4.004M2.003 19.884l10-10v10.002H2.003zm12.086-10.002l10 10-10 10H2.003l10-10z"/></svg>
                      {PROFILE.email}
                    </a>
                    <a href="#projects" className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-muted transition hover:bg-white/8 hover:text-ink">
                      <svg className="size-4" viewBox="0 0 20 20" fill="currentColor"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9a2.5 2.5 0 0 1 2.5 2.5 2.5 2.5 0 0 1-2.5 2.5H5.5A2.5 2.5 0 0 1 3 8z"/><path d="M6 12h6"/></svg>
                      Projects
                    </a>
                  </div>
                </div>
              </motion.section>

              <section id="projects" className="bento-grid relative mx-auto w-full max-w-7xl">
                <div className="bento-cell relative col-span-2 row-span-2">
                  <IdentityTile />
                  <div className="relative z-10 h-full w-full rounded-2xl border border-white/10 bg-surface-2 p-6 text-ink">
                    <div className="flex items-center gap-2 text-[0.55rem] uppercase tracking-[0.18em] text-muted">Value prop</div>
                    <p className="mt-1.5 text-sm leading-relaxed">{PROFILE.tagline}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {["Java", "Spring Boot", "React", "TypeScript", "Cloud", "Customer Support"].map((t) => <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-[0.6rem] font-semibold text-muted">{t}</span>)}
                    </div>
                  </div>
                </div>
                <div className="bento-cell"><TelemetryTile /></div>
                <div className="bento-cell relative col-span-2">
                  <h2 className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-[0.16em] text-muted"><img src="/favicon.svg" alt="" className="size-4" />Featured projects</h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {PROJECTS.map((p) => <ProjectCard key={p.id} p={p} />)}
                  </div>
                </div>
                <motion.div
                  className="bento-cell relative col-span-2"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ type: "spring", stiffness: 240, damping: 24 }}
                >
                  <ExperienceTile />
                </motion.div>
                <div className="bento-cell relative col-end-4 z-30"><Dock /></div>
              </section>

              <footer id="contact" className="relative z-10 mx-auto w-full max-w-6xl">
                <div className="flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-end sm:justify-between">
                  <div><h2 className="font-black text-lg">Let's talk.</h2><p className="text-muted">Open to Dublin roles in tech and customer support.</p></div>
                  <div className="flex gap-4">
                    <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-2 transition hover:text-ink"><svg className="size-4" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.884l7.997-4.004M2.003 19.884l10-10v10.002H2.003zm12.086-10.002l10 10-10 10H2.003l10-10z"/></svg>{PROFILE.email}</a>
                    <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`} className="flex items-center gap-2 transition hover:text-ink"><svg className="size-4" viewBox="0 0 20 20" fill="currentColor"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9a2.5 2.5 0 0 1 2.5 2.5 2.5 2.5 0 0 1-2.5 2.5H5.5A2.5 2.5 0 0 1 3 8z"/><path d="M6 12h6"/></svg>{PROFILE.phone}</a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-ink"><svg className="size-4" viewBox="0 0 20 20" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-5 2v2H7v-2h7zm-2 3.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm-5 2a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/></svg>LinkedIn</a>
                  </div>
                </div>
              </footer>
            </div>
          </main>
          <CmdKPalette />
        </div>
      </ToastProvider>
    </ThemeProvider>
    </OverlayProvider>
    </LayoutGroup>
    </MotionConfig>
  );
}
