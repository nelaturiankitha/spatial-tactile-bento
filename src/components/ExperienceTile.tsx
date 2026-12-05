import { EXPERIENCE, PROFILE, SKILLS, CERTIFICATIONS, EDUCATION } from "../data";

export function ExperienceTile() {
  return (
    <section className="tile relative z-10 col-span-2 rounded-2xl border border-white/10 bg-surface-2 p-6 text-ink">
      <h3 className="text-sm font-black uppercase tracking-[0.16em] text-muted">Career timeline</h3>

      <div className="mt-4 grid grid-cols-1 gap-2.5 lg:grid-cols-2">
        {EXPERIENCE.map((e, i) => (
          <div key={e.company} className="rounded-xl border border-white/5 bg-white/3 p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[0.55rem] font-bold text-black">{i + 1}</span>
              <h4 className="text-sm font-bold">{e.title}</h4>
              <span className="font-mono text-[0.55rem] text-muted">{e.period}</span>
            </div>
            <p className="mt-1 text-xs font-semibold text-muted">{e.company}</p>
            <ul className="mt-2 space-y-1">
              {e.list.map((b) => (
                <li key={b.slice(0, 40)} className="flex gap-1.5 text-[0.7rem] leading-relaxed text-muted">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-emerald-400/70" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-white/5 bg-white/3 p-3">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">Languages &amp; frameworks</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {[...SKILLS.languages, ...SKILLS.frameworks].map((t) => (
              <span key={t} className="rounded bg-white/5 px-1.5 py-0.5 text-[0.6rem] text-muted">{t}</span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-white/5 bg-white/3 p-3">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">Cloud &amp; DevOps</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {SKILLS.cloudDevops.map((t) => (
              <span key={t} className="rounded bg-white/5 px-1.5 py-0.5 text-[0.6rem] text-muted">{t}</span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-white/5 bg-white/3 p-3">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">Databases &amp; data</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {[...SKILLS.databases, ...SKILLS.tools.slice(0, 5)].map((t) => (
              <span key={t} className="rounded bg-white/5 px-1.5 py-0.5 text-[0.6rem] text-muted">{t}</span>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-white/5 bg-white/3 p-3">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">Credentials</p>
          <ul className="mt-2 space-y-1.5">
            {CERTIFICATIONS.map((c) => (
              <li key={c} className="flex gap-1.5 text-[0.65rem] leading-snug text-ink/80">
                <span className="mt-1 size-1 shrink-0 rounded-full bg-emerald-400/70" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {EDUCATION.map((e) => (
          <div key={e.school} className="rounded-xl border border-white/5 bg-white/3 p-3">
            <p className="text-xs font-bold">{e.degree}</p>
            <p className="text-[0.65rem] text-muted">{e.school} · {e.period}</p>
            <p className="mt-1 text-[0.65rem] text-muted">{e.note}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[0.6rem] font-mono text-muted">
        {PROFILE.name} · {PROFILE.email}
      </p>
    </section>
  );
}