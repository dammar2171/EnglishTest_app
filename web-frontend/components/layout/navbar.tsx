"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Compass, Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { cn } from "@/lib/utils";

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
    <header
      className={cn(
        "sticky top-0 z-30 border-b bg-background transition-shadow",
        scrolled ? "border-border shadow-sm" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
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
          className="hidden items-center gap-1 rounded-full border border-border bg-surface-low p-1 md:flex"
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
          <Link
            href={ROUTES.LOGIN}
            className={cn(buttonVariants({ variant: "ghost" }), "h-10 px-4 text-label-lg")}
          >
            Login
          </Link>
          <Link
            href={ROUTES.REGISTER}
            className={cn(buttonVariants(), "group h-10 gap-1.5 px-5 text-label-lg text-primary-foreground")}
          >
            Register
            <ArrowRight
              className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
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
          className="animate-surface-enter border-t border-border bg-background px-4 py-4 md:hidden"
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
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-3">
              <Link
                href={ROUTES.LOGIN}
                className={cn(buttonVariants({ variant: "outline" }), "h-10 text-label-lg")}
              >
                Login
              </Link>
              <Link href={ROUTES.REGISTER} className={cn(buttonVariants(), "h-10 text-label-lg text-primary-foreground")}>
                Register
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
