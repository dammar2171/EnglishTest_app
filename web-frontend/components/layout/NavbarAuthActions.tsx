"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { ArrowRight, ChevronDown, LogOut, UserRound } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { cn } from "@/lib/utils";
import { logout } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

const menuLinks = [
  { label: "Dashboard", href: ROUTES.DASHBOARD },
  { label: "Profile", href: ROUTES.PROFILE },
  { label: "History", href: ROUTES.HISTORY },
];

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function NavbarAuthActions({ layout = "desktop", onNavigate }: {
  layout?: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const isMobile = layout === "mobile";

  if (!hasHydrated) {
    return (
      <div
        aria-hidden="true"
        className={cn("h-10 rounded-lg bg-surface-low", isMobile ? "w-full" : "w-44")}
      />
    );
  }

  if (!user) {
    return isMobile ? (
      <div className="grid grid-cols-2 gap-2">
        <Link
          href={ROUTES.LOGIN}
          onClick={onNavigate}
          className={cn(buttonVariants({ variant: "outline" }), "h-10 text-label-lg")}
        >
          Login
        </Link>
        <Link
          href={ROUTES.REGISTER}
          onClick={onNavigate}
          className={cn(buttonVariants(), "h-10 text-label-lg text-primary-foreground")}
        >
          Register
        </Link>
      </div>
    ) : (
      <div className="flex items-center gap-2">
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
    );
  }

  const handleLogout = async () => {
    await logout();
    onNavigate?.();
    router.push(ROUTES.HOME);
  };

  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger
        render={
          <Button
            variant="ghost"
            className={cn(
              "h-10 gap-2 rounded-full px-2 text-label-lg",
              isMobile ? "w-full justify-start" : "pl-1.5 pr-3",
            )}
            aria-label="Account menu"
          />
        }
      >
        <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary text-label-sm font-semibold text-primary-foreground">
          {initials(user.name) || <UserRound className="size-4" aria-hidden="true" />}
        </span>
        {isMobile && <span className="truncate">{user.name}</span>}
        {!isMobile && <ChevronDown className="size-4 text-muted-foreground" aria-hidden="true" />}
      </BaseMenu.Trigger>

      <BaseMenu.Portal>
        <BaseMenu.Positioner sideOffset={8} align="end" className="z-50">
          <BaseMenu.Popup className="w-56 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg">
            <div className="border-b border-border px-3 py-2">
              <p className="truncate text-label-lg font-medium text-foreground">{user.name}</p>
              <p className="truncate text-body-sm text-muted-foreground">{user.email}</p>
            </div>
            <div className="py-1">
              {menuLinks.map((item) => (
                <BaseMenu.LinkItem
                  key={item.href}
                  render={<Link href={item.href} onClick={onNavigate} />}
                  closeOnClick
                  className="flex cursor-pointer items-center rounded-md px-3 py-2 text-body-sm text-foreground outline-none data-[highlighted]:bg-surface-low"
                >
                  {item.label}
                </BaseMenu.LinkItem>
              ))}
            </div>
            <BaseMenu.Separator className="my-1 h-px bg-border" />
            <BaseMenu.Item
              onClick={() => void handleLogout()}
              className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-body-sm text-destructive outline-none data-[highlighted]:bg-destructive-container"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Log out
            </BaseMenu.Item>
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}
