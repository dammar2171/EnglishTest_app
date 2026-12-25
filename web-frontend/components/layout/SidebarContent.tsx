"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Compass, Layers, LayoutDashboard, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { cn } from "@/lib/utils";
import { logout } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export const NAV_ITEMS = [
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: "Practice", href: ROUTES.PRACTICE, icon: Layers },
  { label: "History", href: ROUTES.HISTORY, icon: Clock },
  { label: "Profile", href: ROUTES.PROFILE, icon: User },
];

const initials = (name: string) =>
  name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);

  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <Link href={ROUTES.HOME} className="inline-flex items-center gap-2">
        <span className="inline-flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Compass className="size-4" aria-hidden="true" />
        </span>
        <span className="text-title-md">PrepPath</span>
      </Link>

      <div className="space-y-1 rounded-md border border-border bg-muted p-1">
        <p className="flex items-center justify-between rounded-sm bg-card px-3 py-2 text-label-lg shadow-sm">
          PTE
          <span className="rounded-full bg-secondary-container px-2 text-label-sm text-secondary-container-foreground">Active</span>
        </p>
        <button type="button" disabled className="flex w-full items-center justify-between px-3 py-2 text-label-lg text-outline">
          IELTS
          <span className="rounded-full border border-border bg-card px-2 text-label-sm">Coming soon</span>
        </button>
      </div>

      <nav aria-label="Dashboard" className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-label-lg",
                active
                  ? "bg-primary-container text-primary-container-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-3 border-t border-border pt-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-container text-label-lg text-primary-container-foreground">
            {initials(user?.name ?? "")}
          </span>
          <div className="min-w-0">
            <p className="truncate text-label-lg">{user?.name}</p>
            <p className="truncate text-label-sm text-muted-foreground">{user?.email}</p>
          </div>
        </div>
        {/* the layout sends you to /login once the store is cleared */}
        <Button variant="outline" className="w-full gap-2" onClick={() => void logout().catch(() => {})}>
          <LogOut className="size-4" aria-hidden="true" />
          Logout
        </Button>
      </div>
    </div>
  );
}