import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Footer } from "@/components/Footer";

export default function ProjectsPage() {
  return (
    <div className="pd-page">
      <Navbar />
      <main style={{ paddingTop: "clamp(48px, 6vh, 80px)" }}>
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}
