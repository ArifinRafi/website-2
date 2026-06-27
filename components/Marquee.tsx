"use client";

const KEYWORDS = [
  "ROS",
  "Computer Vision",
  "Edge AI",
  "Jetson",
  "Programmable",
  "Human-Robot Interaction",
  "Manipulation",
  "Navigation",
  "Python & C++",
  "Open SDK",
  "STEM",
  "Real-Time I/O",
];

export default function Marquee() {
  const items = [...KEYWORDS, ...KEYWORDS];
  return (
    <div className="relative border-y border-hairline bg-surface py-5">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee gap-10 will-change-transform">
          {items.map((k, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-10 font-mono text-sm tracking-wide uppercase text-slate"
            >
              {k}
              <span className="h-1.5 w-1.5 rounded-full bg-primary/40" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
