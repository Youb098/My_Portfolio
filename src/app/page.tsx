import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { AboutSection } from "@/sections/AboutSection";
import { GallerySection } from "@/sections/GallerySection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ContactSection } from "@/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ProjectsSection />
      <GallerySection />
      <ContactSection />
    </>
  );
}
