import { cn } from "@/lib/utils";

export function Panel({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      className={cn("rounded-md border border-border bg-card p-6 shadow-sm", className)}
      {...props}
    />
  );
}