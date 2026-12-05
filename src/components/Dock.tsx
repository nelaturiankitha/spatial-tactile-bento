import { PROJECTS, PROFILE } from "../data";

export function Dock() {
  return (
    <div className="dock flex flex-col gap-2 rounded-2xl border border-white/10 bg-surface-1/80 p-4 shadow-2xl">
      <div className="flex flex-wrap gap-1">
        <a href="#top" className="dock-item flex flex-col items-center gap-1 rounded-xl p-2 transition hover:bg-white/5">
          <svg className="size-4 text-muted" viewBox="0 0 20 20" fill="currentColor"><path d="M13.5 12.5a1 1 0 1 0 0-2h-1.3A3.5 3.5 0 0 0 8 10a3.5 3.5 0 0 0 2.14 5.36l1.3-1.3a1 1 0 1 0-1.4-1.4z"/><path d="M3 11h11a2 2 0 0 1 2 2v3H5v-3a2 2 0 0 1 2-2z"/></svg>
          <span className="text-[0.55rem] text-muted">Home</span>
        </a>
        {PROJECTS.map((p) => (
          <a key={p.id} href={`#${p.id}`} className="dock-item flex flex-col items-center gap-1 rounded-xl p-2 transition hover:bg-white/5">
            <svg className="size-4 text-muted" viewBox="0 0 20 20" fill="currentColor"><path d="M12 2a2 2 0 0 1 2 2v6h-2V4h2v4h6V4h2v6h-2v2H8v-2H6v-6H4z"/></svg>
            <span className="text-[0.55rem] text-muted">{p.title}</span>
          </a>
        ))}
        <a href="#contact" className="dock-item flex flex-col items-center gap-1 rounded-xl p-2 transition hover:bg-white/5">
          <svg className="size-4 text-muted" viewBox="0 0 20 20" fill="currentColor"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9a2.5 2.5 0 0 1 2.5 2.5 2.5 2.5 0 0 1-2.5 2.5H5.5A2.5 2.5 0 0 1 3 8z"/><path d="M6 12h6"/></svg>
          <span className="text-[0.55rem] text-muted">Contact</span>
        </a>
      </div>
      <div className="flex items-center justify-between border-t border-white/8 px-1">
        <button className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-muted hover:text-ink">
          <svg className="size-3.5" viewBox="0 0 20 20" fill="currentColor"><circle cx="10" cy="10" r="7"/><path d="M10 7v4l3 2" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
          {PROFILE.timezone}
        </button>
        <span className="text-[0.55rem] font-mono text-muted">⌘K</span>
      </div>
    </div>
  );
}
