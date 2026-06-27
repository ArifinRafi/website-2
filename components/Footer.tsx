"use client";

import Logo from "./Logo";

const LINKS = [
  { label: "Robots", href: "#robots" },
  { label: "Technology", href: "#technology" },
  { label: "Applications", href: "#applications" },
  { label: "Showcase", href: "#showcase" },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative scroll-mt-20 overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-10" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <div className="[&_span]:text-white [&_svg_circle:last-of-type]:fill-white">
              <Logo />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Affordable, fully programmable humanoid and companion robots —
              engineered for research and learning.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-white/40">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-white/40">
              Get in touch
            </h3>
            <form
              className="mt-4 flex flex-col gap-3 sm:flex-row"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="you@university.edu"
                aria-label="Email address"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white/50 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-white px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-gray hover:text-ink"
              >
                Request a Demo
              </button>
            </form>
            <div className="mt-6 flex gap-3">
              {["X", "in", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={`Anthrobotics on ${s}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 font-mono text-xs text-white/70 transition-colors hover:border-white/50 hover:text-white"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="font-mono text-xs tracking-wide text-white/40">
            © 2026 Anthrobotics — Robotics for research &amp; learning.
          </p>
          <p className="font-mono text-xs tracking-wide text-white/40">
            STATUS: ONLINE
          </p>
        </div>
      </div>
    </footer>
  );
}
