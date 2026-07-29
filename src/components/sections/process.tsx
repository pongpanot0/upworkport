import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion";
import { DrawLine } from "@/components/shared/motion-extras";
import { processSteps } from "@/data/process";

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Working Process"
            title="A clear path from idea to production"
            description="Structured delivery that keeps business goals and technical quality aligned."
          />
        </FadeIn>

        <StaggerContainer className="relative grid gap-6 md:grid-cols-5">
          <DrawLine className="pointer-events-none absolute top-8 right-0 left-0 hidden h-px md:block" />
          {processSteps.map((item) => (
            <StaggerItem key={item.step} className="relative">
              <div className="flex flex-col items-start md:items-center md:text-center">
                <div className="relative z-10 mb-4 flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-background text-lg font-semibold text-primary shadow-sm">
                  {item.step}
                </div>
                <h3 className="mb-2 text-base font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
