import Reveal from "./ui/Reveal";
import AnimatedText from "./ui/AnimatedText";
import { SectionLabel } from "./ui/atoms";
import RobotCard, { Robot } from "./RobotCard";

const ROBOTS: Robot[] = [
  {
    code: "AB-E1",
    name: "AB-E1",
    nickname: "WALL E",
    pitch:
      "An expressive, treaded companion robot for teaching robotics, computer vision and human-robot interaction.",
    specs: ["5 KG", "JETSON NANO", "10000 mAh", "VISION + VOICE", "ROS"],
    image: "/images/wall-e.jpg",
    imageAlt: "AB-E1 “WALL E” companion robot",
    price: 1250,
    fullSpecs: [
      { label: "Mobility", value: "Treaded mobile base" },
      { label: "Manipulation", value: "Articulated arms" },
      { label: "Expression", value: "Motorised expressive eyes" },
      { label: "Perception", value: "On-board object & face detection" },
      { label: "Audio", value: "Speaker + mic, signature voice & TTS" },
      { label: "Control", value: "Remote or fully autonomous" },
      { label: "AI compute", value: "NVIDIA Jetson Nano — 128-core Maxwell GPU" },
      { label: "GPU performance", value: "472 GFLOPS (FP16), 128 CUDA cores" },
      { label: "CPU", value: "Quad-core ARM Cortex-A57 @ 1.43 GHz" },
      { label: "System memory", value: "4 GB 64-bit LPDDR4 (25.6 GB/s)" },
      { label: "AI storage", value: "microSD (32 GB+), expandable" },
      { label: "Microcontroller", value: "ATmega2560 (Arduino Mega) @ 16 MHz" },
      { label: "MCU memory", value: "256 KB flash · 8 KB SRAM · 4 KB EEPROM" },
      { label: "Communication", value: "UART / Serial, I²C, SPI, USB, GPIO" },
      { label: "Battery", value: "10,000 mAh Li-ion · ~3 hrs runtime" },
      { label: "Programmability", value: "Block-based, Python & C++ — fully programmable" },
      { label: "Built for", value: "Research & educational use" },
    ],
  },
  {
    code: "AB-H1",
    name: "AB-H1",
    nickname: "Pixi v1.0",
    pitch:
      "A 3-foot wheeled humanoid with dual articulated arms — built for manipulation and HRI research.",
    specs: ["~915 MM", "2 ARMS × 3 DOF", "4-WHEEL BASE", "1080P CHEST CAM", "ROS"],
    image: "/images/pixi.jpeg",
    imageAlt: "AB-H1 “Pixi v1.0” wheeled humanoid robot",
    imageFit: "contain",
    price: 1350,
    fullSpecs: [
      { label: "Height", value: "~915 mm (3 ft)" },
      { label: "Arms", value: "Dual servo arms, 3 DOF each" },
      { label: "End effector", value: "Optional grippers" },
      { label: "Base", value: "Stable 4-wheel (mecanum optional)" },
      { label: "Vision", value: "1080p chest webcam, CV & tracking" },
      { label: "AI compute", value: "NVIDIA Jetson Nano — 128-core Maxwell GPU" },
      { label: "GPU performance", value: "472 GFLOPS (FP16), 128 CUDA cores" },
      { label: "CPU", value: "Quad-core ARM Cortex-A57 @ 1.43 GHz" },
      { label: "System memory", value: "4 GB 64-bit LPDDR4 (25.6 GB/s)" },
      { label: "AI storage", value: "microSD (32 GB+), expandable" },
      { label: "Microcontroller", value: "ATmega2560 (Arduino Mega) @ 16 MHz" },
      { label: "MCU memory", value: "256 KB flash · 8 KB SRAM · 4 KB EEPROM" },
      { label: "Communication", value: "UART / Serial, I²C, SPI, USB, GPIO" },
      { label: "Battery", value: "10,000 mAh LiPo" },
      { label: "Programmability", value: "Block-based, Python & C++ — fully programmable" },
      { label: "Built for", value: "Research & educational use" },
    ],
  },
];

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
          text="Two platforms. One mission: real robotics you can actually build on."
          highlight={["build", "on."]}
        />
        <Reveal delay={0.18}>
          <p className="mt-4 max-w-xl text-lg text-slate">
            Programmable from the first boot — from block-based learning to ROS,
            Python and C++ research.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {ROBOTS.map((r, i) => (
            <RobotCard key={r.code} robot={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
