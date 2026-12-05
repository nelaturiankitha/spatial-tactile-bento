import { type ReactNode, useContext, createContext, useState } from "react";

interface ToastKind { kind: "success" | "info" | "error"; message: string; }
interface Toast { id: string; kind: ToastKind["kind"]; message: string; }
interface ToastCtx { toast: (msg: string, kind?: ToastKind["kind"]) => void; }

const Toc = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toast = (message: string, kind: ToastKind["kind"] = "success") => {
    const id = Math.random().toString(36).slice(2, 8);
    setToasts((s) => [...s, { id, kind, message }]);
    setTimeout(() => setToasts((s) => s.filter((t) => t.id !== id)), 2600);
  };
  return (
    <Toc.Provider value={{ toast }}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed right-4 top-16 z-[100] flex w-64 flex-col gap-2.5">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-3 rounded-xl border px-4 py-3 text-sm text-ink shadow-lg"
            style={{
              borderColor: t.kind === "success" ? "rgba(52,211,153,0.35)" : t.kind === "error" ? "rgba(251,113,133,0.35)" : "rgba(255,255,255,0.12)",
              background: t.kind === "success" ? "rgba(52,211,153,0.08)" : t.kind === "error" ? "rgba(251,113,133,0.08)" : "rgba(255,255,255,0.04)",
            }}
          >
            <span className="mt-0.5 size-2.5 rounded-full" style={{ background: t.kind === "success" ? "var(--color-emerald-500)" : t.kind === "error" ? "var(--color-rose-500)" : "var(--color-sky-500)" }} />
            {t.message}
          </div>
        ))}
      </div>
    </Toc.Provider>
  );
}

export function useToast(): ToastCtx {
  const c = useContext(Toc);
  if (!c) throw new Error("useToast must be used within ToastProvider");
  return c;
}
