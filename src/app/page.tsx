import { LensOverlayLazy } from "@/components/hero3d/LensOverlayLazy";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Hero } from "@/components/sections/hero";
import TechMarquee from "@/components/Techmarquee";

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <FeaturedWork />
      <LensOverlayLazy />
    </>
  );
}
