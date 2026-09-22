import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/sections/navbar";
import TechMarquee from "@/components/Techmarquee";
import { FeaturedWork } from "@/components/sections/featured-work";
import { StarFieldBackground } from "@/components/sections/StarFieldBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-transparent text-white">
      <StarFieldBackground color="#22d3ee" />
      <div
        className="relative z-20"
        style={{ "--page-accent": "#22d3ee" } as React.CSSProperties}
      >
        <Navbar />
        <Hero />
        <TechMarquee />
        <FeaturedWork />
        <Footer />
      </div>
    </main>
  );
}
