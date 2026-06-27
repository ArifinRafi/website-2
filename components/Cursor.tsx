"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    setVisible(true);
    const el = ref.current;
    if (!el) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;

    const render = () => {
      // soft trailing easing
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate(${x - 13}px, ${y - 13}px)`;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target as HTMLElement;
      setActive(!!t.closest("a, button, [data-cursor]"));
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={ref}
      className="reticle"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden
    >
      <svg
        viewBox="0 0 26 26"
        width="26"
        height="26"
        style={{
          transition: "transform 0.18s ease",
          transform: active ? "scale(1.5)" : "scale(1)",
        }}
      >
        <g
          stroke="#14181F"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M13 2 V8" />
          <path d="M13 18 V24" />
          <path d="M2 13 H8" />
          <path d="M18 13 H24" />
        </g>
        <circle
          cx="13"
          cy="13"
          r={active ? 3.2 : 1.6}
          fill="#14181F"
          style={{ transition: "r 0.18s ease" }}
        />
      </svg>
    </div>
  );
}
