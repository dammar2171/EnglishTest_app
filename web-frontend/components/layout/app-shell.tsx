"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ROUTES } from "@/constants/route";

const AUTH_ROUTES = new Set<string>([ROUTES.LOGIN, ROUTES.REGISTER]);
const APP_ROUTES = [ROUTES.DASHBOARD, ROUTES.PROFILE, ROUTES.PRACTICE, ROUTES.HISTORY];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideChrome =
    AUTH_ROUTES.has(pathname) || APP_ROUTES.some((route) => pathname.startsWith(route));

  if (hideChrome) return <>{children}</>;

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
