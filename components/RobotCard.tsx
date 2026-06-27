"use client";

import { useRef, useState, MouseEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Corners, MonoChip } from "./ui/atoms";

export type Robot = {
  code: string;
  name: string;
  nickname: string;
  pitch: string;
  specs: string[];
  fullSpecs: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  price: number;
};

export default function RobotCard({ robot, index }: { robot: Robot; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };
  const reset = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
      style={{ perspective: 1200 }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.3s ease",
        }}
        className="relative overflow-hidden rounded-2xl border border-hairline bg-surface p-6 shadow-soft transition-shadow duration-300 hover:shadow-glow sm:p-8"
      >
        <Corners />

        {/* accent sheen on hover */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:animate-sheen group-hover:opacity-100" />
        </div>

        {/* product image */}
        <div
          className="relative mb-6 aspect-[4/3] overflow-hidden rounded-xl border border-hairline bg-canvas bg-dots"
          style={{ transform: "translateZ(40px)" }}
        >
          <Image
            src={robot.image}
            alt={robot.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`transition-transform duration-500 group-hover:scale-105 ${
              robot.imageFit === "contain"
                ? "object-contain p-2"
                : "object-cover"
            }`}
            priority={index === 0}
          />
          {/* subtle accent wash for cohesion */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/10 via-transparent to-transparent" />
          <span className="absolute left-3 top-3 rounded-md bg-surface/85 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-ink backdrop-blur">
            {robot.code}
          </span>
        </div>

        <div style={{ transform: "translateZ(24px)" }}>
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-mono text-xs tracking-widest uppercase text-primary">
              {robot.code}
            </span>
            <span className="font-mono text-[11px] tracking-widest uppercase text-slate">
              MODEL {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
            {robot.name}{" "}
            <span className="text-slate">“{robot.nickname}”</span>
          </h3>

          <p className="mt-3 leading-relaxed text-slate">{robot.pitch}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {robot.specs.map((s) => (
              <MonoChip key={s}>{s}</MonoChip>
            ))}
          </div>

          <div className="mt-6 flex items-end justify-between gap-4 border-t border-hairline pt-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate">
                Starts from
              </span>
              <div className="mt-1 font-display text-2xl font-bold tracking-tight text-ink">
                ${robot.price.toLocaleString("en-US")}
                <span className="ml-1 align-middle font-mono text-[11px] font-medium uppercase tracking-widest text-slate">
                  USD
                </span>
              </div>
            </div>
            <a
              href="#contact"
              data-cursor
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary/40 hover:text-primary"
            >
              Request a quote
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            data-cursor
            className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary transition-colors hover:text-ink"
          >
            {open ? "Hide specs" : "View specs"}
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              aria-hidden
            >
              <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <dl className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2">
                  {robot.fullSpecs.map((row) => (
                    <div key={row.label} className="bg-surface px-4 py-3">
                      <dt className="font-mono text-[10px] uppercase tracking-widest text-slate">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-sm text-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
