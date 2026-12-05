import type { ReactNode } from "react";


export function ProjectPreview({ id }: { id: string }): ReactNode {
  const commonPreview = (
    <div className="preview-canvas absolute inset-0">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/5">
          <svg className="h-8 w-8 text-white/70" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="10" cy="10" r="7"/><path d="M10 7v4l3 2" strokeLinecap="round"/></svg>
        </div>
      </div>
    </div>
  );

  if (id === "pubbuddy") {
    return (
      <div className="preview-canvas">
        {commonPreview}
        <div className="absolute bottom-3 left-3 flex gap-2">
          {["Zurich", "Berlin", "Barcelona"].map((c) => (
            <span key={c} className="rounded-md bg-white/5 px-2.5 py-1 text-[0.6rem] font-semibold text-muted">{c}</span>
          ))}
        </div>
      </div>
    );
  }
  if (id === "rankr") {
    return (
      <div className="preview-canvas">
        {commonPreview}
        <div className="absolute bottom-3 right-3 flex gap-1.5">
          {["98% F1", "2.4k evals"].map((m) => (
            <span key={m} className="rounded-md bg-white/5 px-2.5 py-1 text-[0.6rem] font-mono font-semibold text-muted">{m}</span>
          ))}
        </div>
      </div>
    );
  }
  if (id === "supportflow") {
    return (
      <div className="preview-canvas">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <svg className="h-8 w-8 text-white/70" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2}><rect x="3" y="5" width="14" height="12" rx="2"/><path d="M3 7h14M9 5v14" strokeLinecap="round"/></svg>
          </div>
        </div>
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {["AI triage", "SLA tracking"].map((m) => (
            <span key={m} className="rounded-md bg-white/5 px-2.5 py-1 text-[0.6rem] font-semibold text-muted">{m}</span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="preview-canvas">
      {commonPreview}
      <div className="absolute bottom-3 right-3 flex gap-1.5">
        {["38%", "+11pp"].map((m) => (
          <span key={m} className="rounded-md bg-white/5 px-2.5 py-1 text-[0.6rem] font-mono font-semibold text-muted">{m}</span>
        ))}
      </div>
    </div>
  );
}
