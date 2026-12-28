"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SidebarContent } from "@/components/layout/SidebarContent";
import { Topbar } from "@/components/layout/Topbar";
import { PageLoader } from "@/components/shared/PageLoader";
import { ROUTES } from "@/constants/route";
import { useAuthStore } from "@/store/auth.store";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const isLoggedIn = useAuthStore((state) => !!state.refreshToken);

  useEffect(() => {
    if (hasHydrated && !isLoggedIn) router.replace(ROUTES.LOGIN);
  }, [hasHydrated, isLoggedIn, router]);

  if (!hasHydrated || !isLoggedIn) {
    return (
      <div className="min-h-screen bg-surface-low">
        <PageLoader
          variant="page"
          title="Checking your session"
          description="Taking you to your workspace."
          className="min-h-screen"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-low lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="sticky top-0 hidden h-screen overflow-y-auto border-r border-border bg-sidebar lg:block">
        <SidebarContent />
      </aside>
      <div className="min-w-0">
        <Topbar />
        <main className="mx-auto max-w-6xl p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}