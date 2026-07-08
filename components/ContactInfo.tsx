import { ReactNode } from "react";

function Row({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 border-t border-white/10 py-5 first:border-t-0 first:pt-0">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80">
        <span className="h-5 w-5 [&_svg]:h-full [&_svg]:w-full">{icon}</span>
      </span>
      <div>
        <span className="font-mono text-[11px] uppercase tracking-widest text-white/45">
          {label}
        </span>
        <div className="mt-1.5 text-white">{children}</div>
      </div>
    </div>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export default function ContactInfo() {
  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-widest text-signal">
        // Contact Information
      </h3>

      <div className="mt-6">
        <Row
          label="Headquarters"
          icon={
            <svg viewBox="0 0 24 24" {...stroke}>
              <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          }
        >
          <p className="text-lg font-medium leading-snug">Dubai Silicon Oasis</p>
          <p className="mt-1 text-sm text-white/50">
            Dubai, United Arab Emirates
          </p>
        </Row>

        <Row
          label="Email"
          icon={
            <svg viewBox="0 0 24 24" {...stroke}>
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          }
        >
          <a
            href="mailto:info.anthrobotics@gmail.com"
            data-cursor
            className="text-lg font-medium transition-colors hover:text-white/70"
          >
            info.anthrobotics@gmail.com
          </a>
        </Row>
      </div>
    </div>
  );
}
