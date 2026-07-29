import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  FadeIn,
  HoverLift,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/motion";
import { TechBadge } from "@/components/shared/tech-badge";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

const accentStyles = {
  blue: "group-hover:border-primary/40 group-hover:shadow-primary/10",
  gold: "group-hover:border-gold/40 group-hover:shadow-gold/10",
  navy: "group-hover:border-navy/30 group-hover:shadow-navy/10",
};

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Featured Work"
            title="Platforms that power real businesses"
            description="Selected projects spanning multi-tenant SaaS, AI-powered support, and enterprise integrations."
          />
        </FadeIn>

        <StaggerContainer className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <HoverLift>
              <Card
                className={cn(
                  "group h-full border-border/80 bg-card shadow-sm transition-all duration-300 hover:shadow-xl",
                  accentStyles[project.accent]
                )}
              >
                <CardHeader>
                  <div
                    className={cn(
                      "mb-3 h-1 w-12 rounded-full",
                      project.accent === "blue" && "bg-primary",
                      project.accent === "gold" && "bg-gold",
                      project.accent === "navy" && "bg-navy"
                    )}
                  />
                  <CardTitle className="text-xl leading-snug">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.features.map((feature) => (
                      <Badge
                        key={feature}
                        variant="secondary"
                        className="font-normal"
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5 border-t border-border pt-4">
                    {project.tech.map((tech) => (
                      <TechBadge key={tech} label={tech} />
                    ))}
                  </div>
                </CardContent>
              </Card>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
