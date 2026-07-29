"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  AnimatedText,
  MouseTilt,
  HeroScrollFade,
} from "@/components/shared/motion-extras";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { TechBadge } from "@/components/shared/tech-badge";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

function ProductIllustration() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-gold/20 blur-2xl" />

      <motion.div
        className="absolute top-[8%] left-[6%] w-[72%] rounded-xl border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur-md"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-3 flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-red-400/80" />
          <span className="size-2.5 rounded-full bg-gold/80" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-xs text-white/50">Operations Dashboard</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Orders", "CRM", "Stock"].map((label) => (
            <div
              key={label}
              className="rounded-lg border border-white/10 bg-navy/40 p-3"
            >
              <div className="mb-2 h-1.5 w-8 rounded bg-primary/60" />
              <div className="text-lg font-semibold text-white">
                {label === "Orders" ? "1.2k" : label === "CRM" ? "840" : "96%"}
              </div>
              <div className="text-[10px] text-white/50">{label}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 h-16 rounded-lg border border-white/10 bg-gradient-to-r from-primary/20 to-gold/10 p-2">
          <svg viewBox="0 0 200 40" className="h-full w-full" aria-hidden>
            <path
              d="M0 30 Q 30 10, 50 22 T 100 18 T 150 8 T 200 14"
              fill="none"
              stroke="oklch(0.65 0.19 262)"
              strokeWidth="2"
            />
          </svg>
        </div>
      </motion.div>

      <motion.div
        className="absolute right-[4%] bottom-[18%] w-[58%] rounded-xl border border-white/10 bg-white/10 p-3 shadow-xl backdrop-blur-md"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-white/80">AI Assistant</span>
          <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[10px] text-gold">
            Live
          </span>
        </div>
        <div className="space-y-2">
          <div className="rounded-lg bg-primary/30 px-2.5 py-1.5 text-[11px] text-white/90">
            How can I help with this order?
          </div>
          <div className="ml-4 rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] text-white/70">
            Sync inventory & notify customer…
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-[6%] left-[10%] flex items-center gap-2 rounded-full border border-white/10 bg-navy/80 px-3 py-2 text-xs text-white/80 shadow-lg backdrop-blur"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      >
        <span className="size-2 rounded-full bg-emerald-400" />
        Multi-tenant · RBAC · Real-time
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  const reduce = useReducedMotion();
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-navy pt-28 pb-20 text-navy-foreground sm:pt-32 sm:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 gradient-radial" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <motion.div
        className="pointer-events-none absolute -top-24 right-0 size-[420px] rounded-full bg-primary/20 blur-3xl"
        animate={reduce ? undefined : { x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 left-0 size-[320px] rounded-full bg-gold/10 blur-3xl"
        animate={reduce ? undefined : { x: [0, -24, 0], y: [0, -16, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <HeroScrollFade>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <motion.p
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="size-1.5 rounded-full bg-gold" />
            {siteConfig.role}
          </motion.p>

          <AnimatedText
            as="h1"
            immediate
            delay={0.05}
            text={siteConfig.headline}
            className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          />

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            {siteConfig.subheadline}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            <a
              href="#projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 gap-2 bg-primary px-5 text-primary-foreground hover:bg-primary/90"
              )}
            >
              View Projects
              <ArrowDown className="size-4" />
            </a>
            <a
              href={siteConfig.links.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-11 gap-2 border-white/20 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white"
              )}
            >
              Hire Me on Upwork
              <ArrowUpRight className="size-4" />
            </a>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
          >
            {siteConfig.techBadges.map((tech) => (
              <TechBadge key={tech} label={tech} variant="glass" />
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <MouseTilt>
            <ProductIllustration />
          </MouseTilt>
        </motion.div>
      </div>
      </HeroScrollFade>
    </section>
  );
}
