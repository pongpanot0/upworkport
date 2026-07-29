"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = siteConfig.nav
      .map((n) => n.href.replace("#", ""))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/60 bg-background/80 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#hero"
          className="text-lg font-semibold tracking-tight text-navy-foreground mix-blend-difference sm:text-foreground"
          style={scrolled ? undefined : { mixBlendMode: "normal", color: "inherit" }}
        >
          <span className={cn(scrolled ? "text-foreground" : "text-white")}>
            {siteConfig.name}
          </span>
          <span className="text-gold">.</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                scrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-white/75 hover:text-white",
                active === item.href &&
                  (scrolled ? "text-foreground" : "text-white")
              )}
            >
              {item.label}
              {active === item.href ? (
                <motion.span
                  layoutId="nav-underline"
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full",
                    scrolled ? "bg-primary" : "bg-gold"
                  )}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.links.upwork}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden h-9 gap-1.5 bg-gold px-4 text-gold-foreground hover:bg-gold/90 sm:inline-flex"
            )}
          >
            Hire Me on Upwork
            <ArrowUpRight className="size-3.5" />
          </a>

          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "md:hidden",
              scrolled ? "text-foreground" : "text-white hover:bg-white/10"
            )}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
              >
                {item.label}
              </a>
            ))}
            <a
              href={siteConfig.links.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-2 h-11 bg-gold text-gold-foreground hover:bg-gold/90"
              )}
              onClick={() => setOpen(false)}
            >
              Hire Me on Upwork
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
