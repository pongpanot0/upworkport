import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="About"
              title={`${siteConfig.name} — ${siteConfig.role}`}
              description={siteConfig.about}
              className="mb-0"
            />
            <p className="mt-6 text-muted-foreground">
              {siteConfig.tagline} I partner with founders, CTOs, and business
              owners who need dependable software — not demos.
            </p>
          </FadeIn>

          <StaggerContainer className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {siteConfig.stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
