"use client";

import { motion } from "framer-motion";
import Reveal from "./ui/Reveal";
import AnimatedText from "./ui/AnimatedText";
import { SectionLabel } from "./ui/atoms";

type Feature = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const stroke = {
  fill: "none",
  stroke: "#14181F",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const FEATURES: Feature[] = [
  {
    title: "ROS-Enabled",
    desc: "Integrates with standard robotics tooling and simulators.",
    icon: (
      <svg viewBox="0 0 32 32" {...stroke}>
        <circle cx="16" cy="16" r="4" />
        <circle cx="6" cy="7" r="2.5" />
        <circle cx="26" cy="7" r="2.5" />
        <circle cx="16" cy="27" r="2.5" />
        <path d="M8 9l5 4M24 9l-5 4M16 20v4" />
      </svg>
    ),
  },
  {
    title: "Edge AI",
    desc: "NVIDIA Jetson runs vision and AI models on-device, no cloud.",
    icon: (
      <svg viewBox="0 0 32 32" {...stroke}>
        <rect x="10" y="10" width="12" height="12" rx="2" />
        <path d="M14 6v4M18 6v4M14 22v4M18 22v4M6 14h4M6 18h4M22 14h4M22 18h4" />
      </svg>
    ),
  },
  {
    title: "Computer Vision",
    desc: "Object, face and gesture recognition out of the box.",
    icon: (
      <svg viewBox="0 0 32 32" {...stroke}>
        <path d="M4 16s5-8 12-8 12 8 12 8-5 8-12 8S4 16 4 16z" />
        <circle cx="16" cy="16" r="3.5" />
      </svg>
    ),
  },
  {
    title: "Layered Programming",
    desc: "Block-based for beginners; Python & C++ for research.",
    icon: (
      <svg viewBox="0 0 32 32" {...stroke}>
        <path d="M12 10l-6 6 6 6M20 10l6 6-6 6" />
      </svg>
    ),
  },
  {
    title: "Open SDK",
    desc: "Sample projects, APIs and docs from unboxing to deployment.",
    icon: (
      <svg viewBox="0 0 32 32" {...stroke}>
        <path d="M16 4l10 5v8c0 6-4 9-10 11-6-2-10-5-10-11V9l10-5z" />
        <path d="M12 16l3 3 6-6" />
      </svg>
    ),
  },
  {
    title: "Accessible Hardware",
    desc: "Arduino-based real-time control: familiar, repairable.",
    icon: (
      <svg viewBox="0 0 32 32" {...stroke}>
        <rect x="7" y="11" width="18" height="10" rx="2" />
        <path d="M11 11V8M16 11V8M21 11V8M11 21v3M21 21v3" />
      </svg>
    ),
  },
];

export default function Technology() {
  return (
    <section
      id="technology"
      className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="02" title="TECHNOLOGY" />
        </Reveal>
        <AnimatedText
          as="h2"
          className="mt-5 max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl"
          text="Engineered to be opened up, not locked down."
          highlight={["opened", "up,"]}
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative bg-surface p-7 transition-colors hover:bg-canvas"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-hairline bg-canvas transition-colors group-hover:border-primary/30">
                <span className="h-7 w-7 [&_svg]:h-full [&_svg]:w-full">
                  {f.icon}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{f.desc}</p>
              <span className="absolute right-6 top-6 font-mono text-[10px] tracking-widest text-hairline transition-colors group-hover:text-primary/40">
                0{i + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
