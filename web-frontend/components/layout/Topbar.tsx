"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { ROUTES } from "@/constants/route";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, SidebarContent } from "./SidebarContent";

export function Topbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const title = NAV_ITEMS.find((item) => pathname.startsWith(item.href))?.label ?? "PrepPath";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background px-4 md:px-8">
      <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
        <Menu className="size-5" aria-hidden="true" />
      </Button>
      <h1 className="text-title-lg">{title}</h1>
      <Link href={ROUTES.PRACTICE} className={cn(buttonVariants(), "ml-auto gap-2")}>
        Start practice
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>

      {/* mobile drawer */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SidebarContent onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  );
}