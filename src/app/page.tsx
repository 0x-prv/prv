import { AboutSection } from "@/components/about/AboutSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Capabilities } from "@/components/home/Capabilities";
import { Hero } from "@/components/home/Hero";
import { ProcessStrip } from "@/components/home/ProcessStrip";
import { StackMarquee } from "@/components/home/StackMarquee";
import { Statement } from "@/components/home/Statement";
import { WorkSection } from "@/components/home/WorkSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <WorkSection />
      <StackMarquee />
      <Capabilities />
      <ProcessStrip />
      <AboutSection />
      <ContactSection />
    </>
  );
}
