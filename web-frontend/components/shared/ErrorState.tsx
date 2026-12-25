"use client";

import Link from "next/link";
import { AlertCircle, Home, RefreshCw } from "lucide-react";
import { Panel } from "@/components/shared/Panel";
import { Button, buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { cn } from "@/lib/utils";

type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  homeHref?: string;
  homeLabel?: string;
  className?: string;
  variant?: "page" | "panel";
};

export function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load this right now. Please try again.",
  onRetry,
  retryLabel = "Try again",
  homeHref = ROUTES.HOME,
  homeLabel = "Go home",
  className,
  variant = "panel",
}: ErrorStateProps) {
  const content = (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center px-6 py-14 text-center">
      <div className="relative">
        <div className="absolute inset-0 scale-150 rounded-full bg-destructive/10 blur-2xl" aria-hidden="true" />
        <div className="relative flex size-16 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive-container/40">
          <AlertCircle className="size-7 text-destructive" aria-hidden="true" />
        </div>
      </div>

      <p className="mt-6 text-label-sm font-medium uppercase tracking-[0.16em] text-destructive">
        Unexpected error
      </p>
      <h2 className="mt-2 text-headline-md text-foreground">{title}</h2>
      <p className="mt-2 text-body-sm leading-6 text-muted-foreground">{message}</p>

      <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
        {onRetry && (
          <Button onClick={onRetry} className="h-10 gap-2 px-5 text-label-lg">
            <RefreshCw className="size-4" aria-hidden="true" />
            {retryLabel}
          </Button>
        )}
        <Link
          href={homeHref}
          className={cn(buttonVariants({ variant: "outline" }), "h-10 gap-2 px-5 text-label-lg")}
        >
          <Home className="size-4" aria-hidden="true" />
          {homeLabel}
        </Link>
      </div>
    </div>
  );

  if (variant === "page") {
    return <div className={cn("flex min-h-[60vh] items-center justify-center px-4", className)}>{content}</div>;
  }

  return <Panel className={cn("overflow-hidden border-destructive/20", className)}>{content}</Panel>;
}
