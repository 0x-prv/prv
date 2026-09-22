import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { About } from "@/components/sections/about";
import { StarFieldBackground } from "@/components/sections/StarFieldBackground";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-transparent text-white">
      <StarFieldBackground color="#22d3ee" />
      <div
        className="relative z-20"
        style={{ "--page-accent": "#22d3ee" } as React.CSSProperties}
      >
        <Navbar />
        <div className="pt-32 sm:pt-36">
          <About />
        </div>
        <Footer />
      </div>
    </main>
  );
}