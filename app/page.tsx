import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import MissionStrip from "@/components/MissionStrip";
import Robots from "@/components/Robots";
import Technology from "@/components/Technology";
import Applications from "@/components/Applications";
import Stats from "@/components/Stats";
import Showcase from "@/components/Showcase";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <MissionStrip />
        <Robots />
        <Technology />
        <Applications />
        <Stats />
        <Showcase />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
