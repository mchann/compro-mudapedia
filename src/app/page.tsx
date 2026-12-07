import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatementSection } from "@/components/StatementSection";
import { TrackRecord } from "@/components/TrackRecord";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { PackagesSection } from "@/components/PackagesSection";
import { TeamSection } from "@/components/TeamSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingConsult } from "@/components/FloatingConsult";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <Hero />
      <main id="panel">
        <StatementSection />
        <TrackRecord />
        <ServicesSection />
        <ProjectsSection limit={4} />
        <PackagesSection />
        <TeamSection />
      </main>
      <ContactSection />
      <Footer />
      <FloatingConsult />
    </SmoothScrollProvider>
  );
}
