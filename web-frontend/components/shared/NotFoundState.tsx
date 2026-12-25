import Link from "next/link";
import { Compass, Home, SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { cn } from "@/lib/utils";

type NotFoundStateProps = {
  title?: string;
  message?: string;
  homeHref?: string;
  homeLabel?: string;
  backHref?: string;
  backLabel?: string;
  className?: string;
};

export function NotFoundState({
  title = "Page not found",
  message = "The page you’re looking for doesn’t exist or has been moved.",
  homeHref = ROUTES.HOME,
  homeLabel = "Go home",
  backHref = ROUTES.DASHBOARD,
  backLabel = "Go to dashboard",
  className,
}: NotFoundStateProps) {
  return (
    <main className={cn("flex min-h-[70vh] items-center justify-center px-4 py-16", className)}>
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <div className="relative">
          <div className="absolute inset-0 scale-150 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
          <div className="relative flex size-20 items-center justify-center rounded-3xl border border-border bg-card shadow-sm">
            <SearchX className="size-9 text-primary" aria-hidden="true" />
          </div>
        </div>

        <p className="mt-8 text-label-sm font-medium uppercase tracking-[0.18em] text-primary">404</p>
        <h1 className="mt-2 text-headline-lg-mobile text-foreground md:text-headline-lg">{title}</h1>
        <p className="mt-3 text-body-md leading-7 text-muted-foreground">{message}</p>

        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link href={homeHref} className={cn(buttonVariants(), "h-10 gap-2 px-5 text-label-lg text-primary-foreground")}>
            <Home className="size-4" aria-hidden="true" />
            {homeLabel}
          </Link>
          <Link
            href={backHref}
            className={cn(buttonVariants({ variant: "outline" }), "h-10 gap-2 px-5 text-label-lg")}
          >
            <Compass className="size-4" aria-hidden="true" />
            {backLabel}
          </Link>
        </div>
      </div>
    </main>
  );
}
