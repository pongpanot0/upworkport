import { ArrowUpRight, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/shared/motion";
import { GithubIcon, LinkedinIcon } from "@/components/shared/social-icons";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const channels = [
  {
    href: siteConfig.links.upwork,
    label: "Upwork",
    description: "Hire me for freelance projects",
    external: true,
    primary: true,
  },
  {
    href: siteConfig.links.linkedin,
    label: "LinkedIn",
    description: "Connect professionally",
    icon: LinkedinIcon,
    external: true,
  },
  {
    href: siteConfig.links.github,
    label: "GitHub",
    description: "View code & open source",
    icon: GithubIcon,
    external: true,
  },
  {
    href: siteConfig.links.email,
    label: "Email",
    description: siteConfig.email,
    icon: Mail,
    external: false,
  },
] as const;

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-navy py-20 text-navy-foreground sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 gradient-radial opacity-60" />

        <FadeIn className="relative text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-gold uppercase">
            Contact
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {siteConfig.contactCta}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/65 sm:text-lg">
            Ready to turn your workflows into a scalable software product?
            Let&apos;s talk about scope, timeline, and the right architecture.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={siteConfig.links.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 gap-2 bg-gold px-6 text-base text-gold-foreground hover:bg-gold/90"
              )}
            >
              Hire Me on Upwork
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="relative mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel) => {
            const Icon = "icon" in channel ? channel.icon : null;
            return (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className={cn(
                  "rounded-2xl border p-5 transition-all hover:-translate-y-0.5",
                  "primary" in channel && channel.primary
                    ? "border-gold/30 bg-gold/10 hover:bg-gold/15"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                )}
              >
                <div className="mb-2 flex items-center gap-2">
                  {Icon ? <Icon className="size-4 text-white/70" /> : null}
                  <span className="font-medium text-white">{channel.label}</span>
                </div>
                <p className="text-sm text-white/55">{channel.description}</p>
              </a>
            );
          })}
        </FadeIn>
      </div>
    </section>
  );
}
