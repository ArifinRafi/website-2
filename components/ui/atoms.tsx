import { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-xs tracking-widest uppercase text-primary">
      {children}
    </span>
  );
}

export function MonoChip({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[11px] tracking-wide uppercase text-slate bg-canvas border border-hairline rounded-lg px-2.5 py-1">
      {children}
    </span>
  );
}

export function StatusPill({
  children,
  tone = "primary",
}: {
  children: ReactNode;
  tone?: "primary" | "signal";
}) {
  const dot = tone === "signal" ? "bg-signal" : "bg-primary";
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-ink bg-surface border border-hairline rounded-full px-3 py-1.5 shadow-soft">
      <span className="relative flex h-2 w-2">
        <span
          className={`absolute inline-flex h-full w-full rounded-full ${dot} opacity-70 animate-pulseDot`}
        />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dot}`} />
      </span>
      {children}
    </span>
  );
}

/** Blueprint corner brackets that frame a panel */
export function Corners() {
  const base =
    "pointer-events-none absolute h-4 w-4 border-primary/40";
  return (
    <>
      <span className={`${base} left-3 top-3 border-l border-t`} />
      <span className={`${base} right-3 top-3 border-r border-t`} />
      <span className={`${base} left-3 bottom-3 border-l border-b`} />
      <span className={`${base} right-3 bottom-3 border-r border-b`} />
    </>
  );
}

export function SectionLabel({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs tracking-widest uppercase text-primary">
        // {index} — {title}
      </span>
      <span className="h-px flex-1 max-w-[120px] bg-hairline" />
    </div>
  );
}
