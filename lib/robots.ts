export type SpecRow = { label: string; value: string };

export type Robot = {
  slug: string;
  code: string;
  name: string;
  nickname: string;
  category: string;
  pitch: string;
  specs: string[];
  fullSpecs: SpecRow[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  /** all product images for the detail page (first one is the primary). */
  gallery?: string[];
  price: number;
};

export const ROBOTS: Robot[] = [
  {
    slug: "wall-e",
    code: "AB-E1",
    name: "AB-E1",
    nickname: "WALL E",
    category: "Companion robot",
    pitch:
      "An expressive, treaded companion robot for teaching robotics, computer vision and human-robot interaction.",
    specs: ["5 KG", "JETSON NANO", "10000 mAh", "VISION + VOICE", "ROS"],
    image: "/images/wall-e2.webp",
    imageAlt: "AB-E1 “WALL E” companion robot",
    gallery: ["/images/wall-e2.webp", "/images/wall-e1.webp"],
    price: 12500,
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
    slug: "pixi",
    code: "AB-H1",
    name: "AB-H1",
    nickname: "Max Version 1.0",
    category: "Wheeled humanoid",
    pitch:
      "A 3-foot wheeled humanoid with dual articulated arms — built for manipulation and HRI research.",
    specs: ["~915 MM", "2 ARMS × 3 DOF", "4-WHEEL BASE", "1080P CHEST CAM", "ROS"],
    image: "/images/pixi.jpeg",
    imageAlt: "AB-H1 “Max Version 1.0” wheeled humanoid robot",
    imageFit: "contain",
    price: 16750,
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
      { label: "Battery", value: "10,000 mAh Lithium-ion" },
      { label: "Programmability", value: "Block-based, Python & C++ — fully programmable" },
      { label: "Built for", value: "Research & educational use" },
    ],
  },
  {
    slug: "hulk",
    code: "AB-U1",
    name: "AB-U1",
    nickname: "Hulk",
    category: "Unmanned ground vehicle (UGV)",
    pitch:
      "A rugged, payload-carrying UGV built for SLAM, autonomous navigation and field robotics research.",
    specs: ["15 KG", "20 KG PAYLOAD", "JETSON ORIN", "RPLIDAR A1", "ROS"],
    image: "/images/hulk-v1.jpeg",
    imageAlt: "AB-U1 “Hulk” unmanned ground vehicle",
    price: 20000,
    fullSpecs: [
      { label: "Type", value: "Unmanned ground vehicle (UGV)" },
      { label: "Weight", value: "15 kg" },
      { label: "Payload", value: "Carries up to 20 kg on top" },
      { label: "Runtime", value: "~30 min per charge" },
      { label: "Battery", value: "Lithium-ion battery pack · 20,000 mAh" },
      { label: "LIDAR", value: "RPLIDAR A1 — 360° 2D laser scanner" },
      { label: "Depth camera", value: "Intel RealSense (RGB-D)" },
      { label: "AI compute", value: "NVIDIA Jetson Orin — Ampere GPU + Tensor Cores" },
      { label: "Navigation", value: "SLAM-ready — mapping, localisation & autonomous nav" },
      { label: "Manipulation", value: "Optional robotic arm mount" },
      { label: "Modularity", value: "Fully adjustable & reconfigurable components" },
      { label: "Communication", value: "UART / Serial, I²C, SPI, USB, Ethernet, GPIO" },
      { label: "Programmability", value: "Block-based, Python & C++ — fully programmable" },
      { label: "Built for", value: "SLAM-based research, ROS development & education" },
    ],
  },
];

export function getRobot(slug: string): Robot | undefined {
  return ROBOTS.find((r) => r.slug === slug);
}
