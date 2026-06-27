"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

type Tag = "h1" | "h2" | "h3" | "p" | "span";

type Props = {
  text: string;
  className?: string;
  as?: Tag;
  delay?: number;
  stagger?: number;
  /** words (punctuation-insensitive) rendered with the brand gradient */
  highlight?: string[];
};

const wordVariant: Variants = {
  hidden: { y: "115%" },
  show: {
    y: "0%",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const clean = (w: string) => w.replace(/[.,;:—]/g, "");

export default function AnimatedText({
  text,
  className,
  as = "h2",
  delay = 0,
  stagger = 0.045,
  highlight = [],
}: Props) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.h2;
  const words = text.split(" ");
  const hi = new Set(highlight.map(clean));
  const isHi = (w: string) => hi.has(clean(w));

  if (reduce) {
    return (
      <MotionTag
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {words.map((w, i) => (
          <span key={i} className={isHi(w) ? "text-gradient" : undefined}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      {words.map((w, i) => (
        <span
          key={i}
          className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            variants={wordVariant}
            className={`inline-block ${isHi(w) ? "text-gradient" : ""}`}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
