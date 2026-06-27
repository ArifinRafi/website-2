import Reveal from "./ui/Reveal";
import AnimatedText from "./ui/AnimatedText";
import MagneticButton from "./ui/MagneticButton";

export default function CTA() {
  return (
    <section className="relative py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-hairline bg-ink px-6 py-16 text-center shadow-soft sm:px-12 sm:py-20">
            {/* animated accent sweep */}
            <div className="pointer-events-none absolute inset-0 opacity-60">
              <div className="absolute -inset-x-1/2 top-0 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent animate-marquee" />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-dots opacity-10" />

            <div className="relative">
              <AnimatedText
                as="h2"
                className="mx-auto max-w-2xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
                text="Bring a robot to your lab."
              />
              <p className="mx-auto mt-4 max-w-lg text-lg text-white/70">
                Programmable humanoid and companion robots, ready for research
                and learning. Let&apos;s talk about your lab.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton href="#contact" variant="invert">
                  Request a Demo
                </MagneticButton>
                <a
                  href="#contact"
                  data-cursor
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/10"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M8 2v8m0 0l-3-3m3 3l3-3M3 13h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Download Spec Sheet
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
