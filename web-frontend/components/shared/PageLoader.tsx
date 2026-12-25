import { Panel } from "@/components/shared/Panel";
import { Spinner } from "@/components/shared/Spinner";
import { cn } from "@/lib/utils";

type PageLoaderProps = {
  title?: string;
  description?: string;
  className?: string;
  variant?: "page" | "panel";
};

export function PageLoader({
  title = "Loading",
  description = "Getting everything ready for you.",
  className,
  variant = "panel",
}: PageLoaderProps) {
  const content = (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-6 py-14 text-center">
      <div className="relative">
        <div className="absolute inset-0 scale-150 rounded-full bg-primary/10 blur-2xl" aria-hidden="true" />
        <div className="relative flex size-16 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
          <Spinner />
        </div>
      </div>
      <p className="mt-6 text-label-sm font-medium uppercase tracking-[0.16em] text-primary">
        PrepPath
      </p>
      <h2 className="mt-2 text-headline-md text-foreground">{title}</h2>
      <p className="mt-2 max-w-sm text-body-sm text-muted-foreground">{description}</p>

      <div className="mt-8 w-full space-y-3" aria-hidden="true">
        <div className="h-3 w-full animate-pulse rounded-full bg-surface-high" />
        <div className="h-3 w-5/6 animate-pulse rounded-full bg-surface-high" />
        <div className="h-3 w-2/3 animate-pulse rounded-full bg-surface-high" />
      </div>
    </div>
  );

  if (variant === "page") {
    return <div className={cn("flex min-h-[60vh] items-center justify-center", className)}>{content}</div>;
  }

  return <Panel className={cn("overflow-hidden", className)}>{content}</Panel>;
}
