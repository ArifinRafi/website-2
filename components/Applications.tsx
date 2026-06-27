import Reveal from "./ui/Reveal";
import AnimatedText from "./ui/AnimatedText";
import { SectionLabel } from "./ui/atoms";

const APPS = [
  { t: "Robotics & embedded coursework", n: "01" },
  { t: "Computer-vision projects", n: "02" },
  { t: "Human-robot interaction studies", n: "03" },
  { t: "ROS navigation & manipulation", n: "04" },
  { t: "Edge AI / ML deployment", n: "05" },
  { t: "STEM outreach & exhibitions", n: "06" },
];

export default function Applications() {
  return (
    <section id="applications" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="03" title="APPLICATIONS" />
        </Reveal>
        <AnimatedText
          as="h2"
          className="mt-5 max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl"
          text="Built for the work that happens in real labs."
          highlight={["real", "labs."]}
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APPS.map((a, i) => (
            <Reveal key={a.t} delay={(i % 3) * 0.08}>
              <div className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-hairline bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow">
                <span className="font-mono text-sm text-primary">{a.n}</span>
                <p className="font-display text-lg font-medium leading-snug text-ink">
                  {a.t}
                </p>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary to-graphite transition-all duration-500 group-hover:w-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
