"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/shared/ErrorState";
import { ROUTES } from "@/constants/route";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      title="Couldn't load this page"
      message="Something went wrong while loading your workspace. Try again."
      onRetry={reset}
      homeHref={ROUTES.DASHBOARD}
      homeLabel="Back to dashboard"
    />
  );
}
