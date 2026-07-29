import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/shared/motion-extras";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";
import { CaseStudySection } from "@/components/sections/case-study";
import { SkillsSection } from "@/components/sections/skills";
import { AboutSection } from "@/components/sections/about";
import { ProcessSection } from "@/components/sections/process";
import { ContactSection } from "@/components/sections/contact";
import { siteConfig } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  description: siteConfig.tagline,
  url: siteConfig.url,
  email: siteConfig.email,
  sameAs: [
    siteConfig.links.upwork,
    siteConfig.links.linkedin,
    siteConfig.links.github,
  ],
  knowsAbout: [
    "SaaS Platforms",
    "ERP Systems",
    "Business Automation",
    "AI Applications",
    "Next.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <CaseStudySection />
        <SkillsSection />
        <AboutSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
