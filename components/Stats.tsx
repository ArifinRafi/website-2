"use client";

import CountUp from "./ui/CountUp";
import Reveal from "./ui/Reveal";

const STATS = [
  { value: 3, suffix: "", label: "Robot platforms" },
  { value: 3, suffix: " DOF", label: "Per arm" },
  { value: 6, suffix: "", label: "DOF total (Pixi)" },
  { value: 100, suffix: "%", label: "Programmable" },
];

export default function Stats() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/8 via-graphite/5 to-surface p-8 shadow-soft sm:p-12">
            <div className="pointer-events-none absolute inset-0 bg-dots opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center sm:text-left">
                  <div className="font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 font-mono text-xs uppercase tracking-widest text-slate">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
