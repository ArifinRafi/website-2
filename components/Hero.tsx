"use client";

import { motion, useReducedMotion } from "framer-motion";
import RobotVisual from "./RobotVisual";
import MagneticButton from "./ui/MagneticButton";
import { StatusPill } from "./ui/atoms";

const HEADLINE = ["Robots", "built", "to", "be", "programmed."];

export default function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };
  const word = {
    hidden: { y: "110%" },
    show: {
      y: "0%",
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* background motifs */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-dots opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_60%)]" />

      {/* scanning line */}
      {!reduce && (
        <div className="pointer-events-none absolute inset-x-0 top-24 -z-10 h-px overflow-hidden">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-gray to-transparent animate-scan" />
        </div>
      )}

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        {/* copy */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-xs tracking-widest uppercase text-primary">
              // HUMANOID &amp; COMPANION ROBOTS
            </span>
          </motion.div>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-5 font-display text-5xl font-bold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl"
          >
            {HEADLINE.map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                <motion.span
                  variants={word}
                  className={`inline-block ${
                    w === "programmed." ? "text-gradient" : ""
                  }`}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate"
          >
            Anthrobotics designs affordable, fully programmable humanoid and
            companion robots — engineered for research, learning, and the next
            generation of builders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#robots">
              Explore the Robots
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticButton>
            <MagneticButton href="#showcase" variant="ghost">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M3 2l9 5-9 5V2z" fill="currentColor" />
              </svg>
              Watch in Action
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-9"
          >
            <StatusPill tone="signal">● Launching in Dubai</StatusPill>
          </motion.div>
        </div>

        {/* visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <RobotVisual />
        </motion.div>
      </div>
    </section>
  );
}
