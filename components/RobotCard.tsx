"use client";

import { useRef, useState, MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Corners, MonoChip } from "./ui/atoms";
import type { Robot } from "@/lib/robots";

export default function RobotCard({ robot, index }: { robot: Robot; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const href = `/robots/${robot.slug}`;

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
      className="group relative h-full"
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
        className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-surface p-6 shadow-soft transition-shadow duration-300 hover:shadow-glow sm:p-7"
      >
        <Corners />

        {/* accent sheen on hover */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:animate-sheen group-hover:opacity-100" />
        </div>

        {/* product image — clickable */}
        <Link
          href={href}
          aria-label={`View ${robot.name} “${robot.nickname}” specs`}
          className="relative mb-6 block aspect-[4/3] overflow-hidden rounded-xl border border-hairline bg-canvas bg-dots"
          style={{ transform: "translateZ(40px)" }}
        >
          <Image
            src={robot.image}
            alt={robot.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`transition-transform duration-500 group-hover:scale-105 ${
              robot.imageFit === "contain" ? "object-contain p-2" : "object-cover"
            }`}
            priority={index === 0}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/10 via-transparent to-transparent" />
          <span className="absolute left-3 top-3 rounded-md bg-surface/85 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-ink backdrop-blur">
            {robot.code}
          </span>
        </Link>

        <div className="flex flex-1 flex-col" style={{ transform: "translateZ(24px)" }}>
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-mono text-xs tracking-widest uppercase text-primary">
              {robot.category}
            </span>
            <span className="font-mono text-[11px] tracking-widest uppercase text-slate">
              MODEL {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">
            <Link href={href} className="transition-colors hover:text-primary">
              {robot.name} <span className="text-slate">“{robot.nickname}”</span>
            </Link>
          </h3>

          <p className="mt-3 leading-relaxed text-slate">{robot.pitch}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {robot.specs.map((s) => (
              <MonoChip key={s}>{s}</MonoChip>
            ))}
          </div>

          {/* price + quote */}
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-hairline pt-5">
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
            </a>
          </div>

          {/* view specs -> detail page */}
          <Link
            href={href}
            data-cursor
            className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-primary transition-colors hover:text-ink"
          >
            View full specs
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
