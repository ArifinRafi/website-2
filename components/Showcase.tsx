import Reveal from "./ui/Reveal";
import AnimatedText from "./ui/AnimatedText";
import { SectionLabel, StatusPill } from "./ui/atoms";

export default function Showcase() {
  return (
    <section id="showcase" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionLabel index="04" title="SHOWCASE" />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-5">
                <StatusPill tone="signal">● Launching in Dubai</StatusPill>
              </div>
            </Reveal>
            <AnimatedText
              as="h2"
              delay={0.1}
              className="mt-6 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl"
              text="See them live."
              highlight={["live."]}
            />
            <Reveal delay={0.22}>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate">
                We&apos;re demonstrating remote operation, on-board vision and
                programmable behaviour for regional universities and research
                partners. Watch WALL E and Pixi run real tasks — then take the
                controls yourself.
              </p>
            </Reveal>
            <Reveal delay={0.28}>
              <ul className="mt-7 space-y-3">
                {[
                  "Live remote operation demos",
                  "On-board computer vision in action",
                  "Hands-on programmable behaviour",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-ink">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                        <path d="M2.5 6.5l2.5 2.5 4.5-5" stroke="#14181F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* media placeholder */}
          <Reveal delay={0.15}>
            <div className="group relative aspect-video overflow-hidden rounded-2xl border border-hairline bg-canvas bg-grid shadow-soft">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <button
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-glow transition-transform duration-300 group-hover:scale-110"
                  aria-label="Play showcase video"
                  data-cursor
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                    <path d="M5 3l11 7-11 7V3z" fill="currentColor" />
                  </svg>
                </button>
                <span className="font-mono text-[11px] uppercase tracking-widest text-slate">
                  [ Showcase video / gallery ]
                </span>
              </div>
              {/* hover zoom hint overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-widest text-slate">
                REC ●
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
