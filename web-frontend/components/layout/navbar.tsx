"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { NavbarAuthActions } from "./NavbarAuthActions";

const navItems = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Preparation", href: ROUTES.PREPARATION },
  { label: "Contact", href: ROUTES.CONTACT },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 md:top-10">
      <div
        className={cn(
          "relative overflow-hidden border border-border/70 transition-shadow",
          "rounded-2xl md:rounded-full",
          scrolled ? "shadow-sm" : "shadow-none",
        )}
      >
        <div className="absolute inset-0 bg-[url('/hero.jpg')] bg-cover bg-top" aria-hidden="true" />
        <div className="absolute inset-0 bg-white/70 backdrop-blur-md dark:bg-zinc-950/70" aria-hidden="true" />
        <div className="relative flex h-[4.5rem] items-center justify-between gap-4 px-4 md:px-6">
          <Link
            href={ROUTES.HOME}
            className="group inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Compass
                className="size-5 transition-transform duration-300 motion-safe:group-hover:rotate-45"
                aria-hidden="true"
              />
            </span>
            <span className="text-title-lg text-foreground">
              Prep<span className="text-highlight">Path</span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-border/70 bg-surface-low/80 p-1 md:flex"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-label-lg transition-colors",
                    active
                      ? "bg-background text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <NavbarAuthActions />
          </div>

          <Button
            variant="outline"
            size="icon"
            className="size-10 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </Button>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="animate-surface-enter relative z-10 border-t border-border bg-background px-4 py-4 md:hidden rounded-b-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-label-lg",
                      active
                        ? "bg-primary-container text-primary-container-foreground"
                        : "text-muted-foreground hover:bg-surface-low",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 space-y-2 border-t border-border pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-label-lg text-muted-foreground">Appearance</span>
                  <ThemeToggle />
                </div>
                <NavbarAuthActions layout="mobile" onNavigate={() => setOpen(false)} />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
