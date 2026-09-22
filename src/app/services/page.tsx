import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { Services } from "@/components/sections/services";
import { StarFieldBackground } from "@/components/sections/StarFieldBackground";

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-transparent text-white">
      <StarFieldBackground color="#f59e0b" />
      <div
        className="relative z-20"
        style={{ "--page-accent": "#f59e0b" } as React.CSSProperties}
      >
        <Navbar />
        <div className="pt-32 sm:pt-36">
          <Services />
        </div>
        <Footer />
      </div>
    </main>
  );
}