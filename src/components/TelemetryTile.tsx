import { useState, useEffect } from "react";
import { useTheme } from "../ThemeContext";
import { PROFILE } from "../data";
import { motion } from "framer-motion";

type Mode = "building" | "stack" | "clock";

const MODES: { id: Mode; label: string; icon: string }[] = [
  { id: "building", label: "Building", icon: "✦" },
  { id: "stack", label: "Stack", icon: "◎" },
  { id: "clock", label: "Location · Clock", icon: "◎" },
];

const STACK = ["Java", "Spring Boot", "React", "TypeScript", "Python", "Node.js", "PostgreSQL", "AWS", "Docker", "Kafka", "Vue", "FastAPI"];

export function TelemetryTile() {
  const { theme } = useTheme();
  const [mode, setMode] = useState<Mode>("building");
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="tile absolute rounded-2xl border border-white/10 bg-surface-2 p-5 backdrop-blur-sm sm:p-7" style={{ background: "rgba(17,17,20,0.88)" }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">Live telemetry</h3>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 p-1">
          {MODES.map((m) => (
            <motion.button
              key={m.id}
              onClick={() => setMode(m.id)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${mode === m.id ? "bg-surface-3 text-ink" : "text-muted hover:text-ink"}`}
            >
              <span className="text-base">{m.icon}</span>
              {m.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mt-5 min-h-[140px]">
        {mode === "building" && (
          <div className="flex flex-wrap gap-2.5">
            {["Java", "Spring", "React", "TypeScript", "AWS", "LLM", "Kafka", "Docker"].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                className="animate-pulse rounded-md bg-white/8 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-muted"
                style={{ background: "rgba(255,255,255,0.06)" }}
              >
                {t}
              </motion.span>
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={`birth-${i}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.15, duration: 0.6, ease: "easeOut" }}
                className="text-[0.6rem] font-mono text-muted"
              >
                · · ·
              </motion.span>
            ))}
          </div>
        )}

        {mode === "stack" && (
          <div className="flex flex-wrap gap-1.5">
            {STACK.map((t) => (
              <button key={t} className="rounded-md border border-white/8 bg-white/4 px-2.5 py-1 text-[0.68rem] font-medium text-muted transition hover:border-white/20 hover:text-ink">{t}</button>
            ))}
            <span className="text-[0.6rem] text-muted">· {theme === "dark" ? "toggle light" : "toggle dark"} · {PROFILE.role}</span>
          </div>
        )}

        {mode === "clock" && (
          <div className="flex flex-col items-center gap-3">
            <div className="text-5xl font-black font-mono tracking-tight">{now.toLocaleTimeString("en-IE", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })}</div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <span className="flex items-center gap-1.5"><svg className="size-3.5 text-amber-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="10" cy="10" r="7"/><path d="M10 7v4l3 2" strokeLinecap="round"/></svg> {PROFILE.timezone}</span>
              <span className="flex items-center gap-1.5"><svg className="size-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="10" cy="10" r="7"/><path d="M10 7v4l3 2" strokeLinecap="round"/></svg> 2+ yrs</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
