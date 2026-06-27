import Reveal from "./ui/Reveal";
import AnimatedText from "./ui/AnimatedText";
import { MonoChip } from "./ui/atoms";

export default function MissionStrip() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.6fr_1fr]">
        <AnimatedText
          as="p"
          stagger={0.035}
          className="font-display text-3xl font-medium leading-snug tracking-tight text-ink sm:text-4xl"
          text="We make real robotics accessible — capability that used to cost a fortune, now ready for your lab."
          highlight={["capability", "that", "used", "to", "cost", "a", "fortune"]}
        />
        <Reveal delay={0.15}>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <MonoChip>2 PLATFORMS</MonoChip>
            <MonoChip>ROS-ENABLED</MonoChip>
            <MonoChip>EDU-READY</MonoChip>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
