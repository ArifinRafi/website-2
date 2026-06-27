import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/ui/Reveal";
import AnimatedText from "@/components/ui/AnimatedText";
import MagneticButton from "@/components/ui/MagneticButton";
import { Corners, MonoChip, StatusPill } from "@/components/ui/atoms";
import { ROBOTS, getRobot } from "@/lib/robots";

export function generateStaticParams() {
  return ROBOTS.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const robot = getRobot(params.slug);
  if (!robot) return { title: "Robot not found — Anthrobotics" };
  return {
    title: `${robot.name} “${robot.nickname}” — ${robot.category} | Anthrobotics`,
    description: robot.pitch,
  };
}

export default function RobotDetail({ params }: { params: { slug: string } }) {
  const robot = getRobot(params.slug);
  if (!robot) notFound();

  const gallery = robot.gallery ?? [robot.image];

  return (
    <>
      <Nav />
      <main className="pt-28 sm:pt-32">
        {/* background motifs */}
        <div className="pointer-events-none fixed inset-0 -z-10 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* breadcrumb */}
          <Reveal>
            <Link
              href="/#robots"
              data-cursor
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate transition-colors hover:text-primary"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              All robots
            </Link>
          </Reveal>

          {/* hero */}
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* gallery */}
            <Reveal>
              <div>
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-hairline bg-canvas bg-dots shadow-soft">
                  <Corners />
                  <Image
                    src={gallery[0]}
                    alt={robot.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-4"
                  />
                  <span className="absolute left-4 top-4 rounded-md bg-surface/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest text-ink backdrop-blur">
                    {robot.code}
                  </span>
                </div>

                {gallery.length > 1 && (
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {gallery.slice(1).map((src, i) => (
                      <div
                        key={src}
                        className="relative aspect-[4/3] overflow-hidden rounded-xl border border-hairline bg-canvas bg-dots shadow-soft"
                      >
                        <Image
                          src={src}
                          alt={`${robot.imageAlt} — view ${i + 2}`}
                          fill
                          sizes="(max-width: 1024px) 50vw, 16vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>

            {/* info */}
            <div className="flex flex-col justify-center">
              <Reveal>
                <span className="font-mono text-xs tracking-widest uppercase text-primary">
                  // {robot.category}
                </span>
              </Reveal>
              <AnimatedText
                as="h1"
                className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl"
                text={`${robot.name} “${robot.nickname}”`}
              />
              <Reveal delay={0.15}>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate">
                  {robot.pitch}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {robot.specs.map((s) => (
                    <MonoChip key={s}>{s}</MonoChip>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mt-8 flex flex-wrap items-end gap-6 border-t border-hairline pt-6">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-slate">
                      Starts from
                    </span>
                    <div className="mt-1 font-display text-3xl font-bold tracking-tight text-ink">
                      ${robot.price.toLocaleString("en-US")}
                      <span className="ml-1.5 align-middle font-mono text-xs font-medium uppercase tracking-widest text-slate">
                        USD
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <MagneticButton href="#contact" className="!px-5 !py-3">
                      Request a Demo
                    </MagneticButton>
                    <MagneticButton href="#contact" variant="ghost" className="!px-5 !py-3">
                      Request a quote
                    </MagneticButton>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* full specs */}
          <section className="mt-20 sm:mt-28">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-widest uppercase text-primary">
                  // FULL SPECIFICATIONS
                </span>
                <span className="h-px flex-1 max-w-[160px] bg-hairline" />
              </div>
            </Reveal>
            <AnimatedText
              as="h2"
              className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              text="Every detail, on the table."
              highlight={["table."]}
            />

            <Reveal delay={0.12}>
              <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
                {robot.fullSpecs.map((row) => (
                  <div key={row.label} className="bg-surface px-5 py-4">
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-slate">
                      {row.label}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </section>

          {/* other robots */}
          <section className="mt-20 sm:mt-28">
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                Explore the other robots
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ROBOTS.filter((r) => r.slug !== robot.slug).map((r) => (
                <Reveal key={r.slug}>
                  <Link
                    href={`/robots/${r.slug}`}
                    data-cursor
                    className="group flex items-center gap-4 rounded-2xl border border-hairline bg-surface p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow"
                  >
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-hairline bg-canvas bg-dots">
                      <Image
                        src={r.image}
                        alt={r.imageAlt}
                        fill
                        sizes="120px"
                        className={r.imageFit === "contain" ? "object-contain p-1.5" : "object-cover"}
                      />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                        {r.code}
                      </span>
                      <div className="font-display text-lg font-semibold text-ink">
                        {r.name} <span className="text-slate">“{r.nickname}”</span>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-slate">
                        {r.category}
                      </span>
                    </div>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="ml-auto text-slate transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary"
                      aria-hidden
                    >
                      <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>

          {/* mini CTA */}
          <section className="mb-24 mt-20 sm:mb-28">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-hairline bg-surface p-8 text-center shadow-soft sm:p-12">
                <div className="pointer-events-none absolute inset-0 bg-dots opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
                <div className="relative">
                  <div className="mb-5 flex justify-center">
                    <StatusPill tone="signal">● Launching in Dubai</StatusPill>
                  </div>
                  <h2 className="mx-auto max-w-xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    Bring {robot.nickname} to your lab.
                  </h2>
                  <div className="mt-8 flex justify-center">
                    <MagneticButton href="#contact">Request a Demo</MagneticButton>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
