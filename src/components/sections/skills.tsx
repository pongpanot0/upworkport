import {
  Code2,
  Server,
  Database,
  Cloud,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion";
import { TechBadge } from "@/components/shared/tech-badge";
import { skillGroups } from "@/data/skills";

const icons: Record<(typeof skillGroups)[number]["icon"], LucideIcon> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  cloud: Cloud,
  ai: Sparkles,
};

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20 bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Capabilities"
            title="Modern full-stack toolkit"
            description="From polished interfaces to resilient backends, data layers, cloud delivery, and AI features."
          />
        </FadeIn>

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {skillGroups.map((group) => {
            const Icon = icons[group.icon];
            return (
              <StaggerItem key={group.category}>
                <Card className="h-full border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md">
                  <CardHeader className="pb-3">
                    <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <CardTitle className="text-base">{group.category}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <TechBadge key={skill} label={skill} />
                    ))}
                  </CardContent>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
