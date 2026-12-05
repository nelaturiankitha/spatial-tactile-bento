import { PROFILE } from "../data";

export function IdentityTile() {
  return (
    <section className="tile relative z-10 h-full w-full rounded-2xl border border-white/10 bg-surface-2 p-6 text-ink">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">Name · Role</p>
          <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">{PROFILE.name}</h2>
          <p className="text-sm text-muted">{PROFILE.role} · {PROFILE.timezone}</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed">{PROFILE.tagline}</p>
    </section>
  );
}
