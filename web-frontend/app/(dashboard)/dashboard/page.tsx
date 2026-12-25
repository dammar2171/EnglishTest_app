"use client";

import { Button } from "@/components/ui/button";
import { logout } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <main className="container-page space-y-4 py-8">
      <h1 className="text-headline-md">Welcome, {user?.name}</h1>
      <Button onClick={() => void logout().catch(() => {})}>Log out</Button>
    </main>
  );
}