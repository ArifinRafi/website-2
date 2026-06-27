import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anthrobotics — Robots built to be programmed",
  description:
    "Anthrobotics designs affordable, fully programmable humanoid and companion robots — engineered for research, learning, and the next generation of builders.",
  keywords: [
    "robotics",
    "humanoid robot",
    "companion robot",
    "ROS",
    "research",
    "education",
    "Jetson",
    "computer vision",
  ],
  openGraph: {
    title: "Anthrobotics — Robots built to be programmed",
    description:
      "Affordable, fully programmable humanoid and companion robots for research and learning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
