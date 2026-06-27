import Reveal from "./ui/Reveal";
import AnimatedText from "./ui/AnimatedText";
import { SectionLabel } from "./ui/atoms";
import RobotCard from "./RobotCard";
import { ROBOTS } from "@/lib/robots";

export default function Robots() {
  return (
    <section id="robots" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="01" title="THE ROBOTS" />
        </Reveal>
        <AnimatedText
          as="h2"
          className="mt-5 max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl"
          text="Three platforms. One mission: real robotics you can actually build on."
          highlight={["build", "on."]}
        />
        <Reveal delay={0.18}>
          <p className="mt-4 max-w-xl text-lg text-slate">
            Programmable from the first boot — from block-based learning to ROS,
            Python and C++ research.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {ROBOTS.map((r, i) => (
            <RobotCard key={r.code} robot={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
