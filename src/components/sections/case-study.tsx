"use client";

import { motion } from "framer-motion";
import { ArrowDown, Lightbulb, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";
import { caseStudy } from "@/data/process";

export function CaseStudySection() {
  return (
    <section
      id="case-study"
      className="scroll-mt-20 bg-navy py-20 text-navy-foreground sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            light
            eyebrow="Case Study"
            title="I understand business problems"
            description="Software is only valuable when it removes friction from how a company actually operates."
          />
        </FadeIn>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <FadeIn className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="mb-3 flex items-center gap-2 text-gold">
                <Lightbulb className="size-5" />
                <h3 className="text-sm font-semibold tracking-wide uppercase">
                  Problem
                </h3>
              </div>
              <p className="text-lg leading-relaxed text-white/85">
                {caseStudy.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-primary/30 bg-primary/10 p-6">
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Wrench className="size-5" />
                <h3 className="text-sm font-semibold tracking-wide uppercase">
                  Solution
                </h3>
              </div>
              <p className="text-lg leading-relaxed text-white/90">
                {caseStudy.solution}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <h3 className="mb-6 text-center text-sm font-semibold tracking-widest text-white/60 uppercase">
                Architecture
              </h3>
              <div className="mx-auto flex max-w-xs flex-col items-center">
                {caseStudy.architecture.map((layer, index) => (
                  <div key={layer} className="flex w-full flex-col items-center">
                    <motion.div
                      className="flex w-full items-center justify-center rounded-xl border border-white/15 bg-navy/60 px-4 py-3 text-sm font-medium text-white shadow-lg"
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.4 }}
                    >
                      {layer}
                    </motion.div>
                    {index < caseStudy.architecture.length - 1 ? (
                      <ArrowDown className="my-2 size-4 text-gold/80" />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
