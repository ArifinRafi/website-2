"use client";

import { useRef, ReactNode, MouseEvent } from "react";
import { useReducedMotion } from "framer-motion";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "ghost" | "invert";
  className?: string;
  onClick?: () => void;
};

export default function MagneticButton({
  children,
  href = "#",
  variant = "primary",
  className = "",
  onClick,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.25}px, ${y * 0.3}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-medium tracking-wide overflow-hidden transition-[transform] duration-300 will-change-transform";

  const styles =
    variant === "primary"
      ? "bg-primary text-white shadow-glow"
      : variant === "invert"
        ? "bg-white text-ink shadow-soft"
        : "bg-surface text-ink border border-hairline hover:border-primary/40";

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`${base} ${styles} ${className}`}
      data-cursor
    >
      {/* fill wipe */}
      {variant === "primary" && (
        <span className="absolute inset-0 -z-0 bg-gradient-to-r from-primary via-graphite to-primary bg-[length:200%_100%] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-[marquee_2s_linear_infinite]" />
      )}
      {variant === "ghost" && (
        <span className="absolute inset-0 -z-0 bg-canvas opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      )}
      {variant === "invert" && (
        <span className="absolute inset-0 -z-0 bg-gray/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </a>
  );
}
