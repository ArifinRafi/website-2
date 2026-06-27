"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Animated wireframe robot head + sensor grid.
 * Pure SVG/CSS so it's light, reliable and theme-able.
 */
export default function RobotVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]">
      {/* soft glow */}
      <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-primary/20 via-gray/10 to-transparent blur-3xl" />

      {/* orbiting dotted ring */}
      <motion.div
        className="absolute inset-4 rounded-full border border-dashed border-primary/20"
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-12 rounded-full border border-hairline"
        animate={reduce ? {} : { rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={reduce ? {} : { y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 320 320" className="h-[78%] w-[78%]" aria-hidden>
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#14181F" />
              <stop offset="100%" stopColor="#8A93A6" />
            </linearGradient>
            <radialGradient id="eye" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8A93A6" />
              <stop offset="100%" stopColor="#14181F" />
            </radialGradient>
          </defs>

          {/* antenna */}
          <line x1="160" y1="46" x2="160" y2="74" stroke="#5A6478" strokeWidth="2.5" strokeLinecap="round" />
          <motion.circle
            cx="160"
            cy="42"
            r="6"
            fill="#FF6A3D"
            animate={reduce ? {} : { opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />

          {/* head shell */}
          <rect x="78" y="74" width="164" height="150" rx="34" fill="#FFFFFF" stroke="#0E1320" strokeWidth="2.5" />
          <rect x="78" y="74" width="164" height="150" rx="34" fill="none" stroke="url(#grad)" strokeWidth="1" opacity="0.5" />

          {/* face screen */}
          <rect x="98" y="100" width="124" height="78" rx="18" fill="#0E1320" />

          {/* eyes */}
          <motion.g
            animate={reduce ? {} : { scaleY: [1, 1, 0.12, 1, 1] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
            style={{ transformOrigin: "160px 139px" }}
          >
            <circle cx="134" cy="139" r="13" fill="url(#eye)" />
            <circle cx="186" cy="139" r="13" fill="url(#eye)" />
            <circle cx="138" cy="135" r="4" fill="#FFFFFF" opacity="0.9" />
            <circle cx="190" cy="135" r="4" fill="#FFFFFF" opacity="0.9" />
          </motion.g>

          {/* mouth readout bars */}
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.rect
                key={i}
                x={120 + i * 17}
                y="192"
                width="9"
                height="18"
                rx="2"
                fill="#14181F"
                animate={reduce ? {} : { scaleY: [0.4, 1, 0.5, 0.9, 0.4] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  delay: i * 0.12,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: `${124 + i * 17}px 210px` }}
              />
            ))}
          </g>

          {/* ear modules */}
          <rect x="64" y="120" width="14" height="50" rx="6" fill="#E2E8F2" stroke="#0E1320" strokeWidth="2" />
          <rect x="242" y="120" width="14" height="50" rx="6" fill="#E2E8F2" stroke="#0E1320" strokeWidth="2" />

          {/* neck + base */}
          <rect x="138" y="224" width="44" height="22" fill="#FFFFFF" stroke="#0E1320" strokeWidth="2.5" />
          <path d="M104 290 Q160 256 216 290 Z" fill="#FFFFFF" stroke="#0E1320" strokeWidth="2.5" />
          <line x1="120" y1="278" x2="200" y2="278" stroke="#E2E8F2" strokeWidth="2" />
        </svg>
      </motion.div>

      {/* floating data chips */}
      <FloatingChip className="left-0 top-12" delay={0}>
        VISION: ACTIVE
      </FloatingChip>
      <FloatingChip className="right-0 top-1/3" delay={0.4}>
        DOF: 6
      </FloatingChip>
      <FloatingChip className="bottom-10 left-6" delay={0.8}>
        ROS // OK
      </FloatingChip>
    </div>
  );
}

function FloatingChip({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={reduce ? {} : { y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <span className="flex items-center gap-1.5 rounded-lg border border-hairline bg-surface/90 px-2.5 py-1.5 font-mono text-[10px] tracking-widest uppercase text-ink shadow-soft backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulseDot" />
        {children}
      </span>
    </motion.div>
  );
}
