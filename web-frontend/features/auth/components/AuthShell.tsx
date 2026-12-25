import Link from "next/link";
import {
  ChartNoAxesColumnIncreasing,
  Layers3,
  Sparkles,
  Compass
} from "lucide-react";
import { ROUTES } from "@/constants/route";

const features = [
  {
    icon: Layers3,
    title: "Practise by skill",
    description: "Focused drills for Speaking, Writing, Reading, and Listening.",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Track progress",
    description: "Monitor readiness scores across all 20 PTE task types.",
  },
  {
    icon: Sparkles,
    title: "AI essay feedback",
    description: "Instant scoring and grammar breakdown after every response.",
  },
];

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <section
        className="relative flex min-h-[360px] flex-col overflow-hidden bg-primary px-7 py-8 text-white sm:px-10 lg:min-h-screen lg:px-12 lg:py-10"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(55,48,163,0.84), rgba(49,35,139,0.20)), url('/study.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <Link href={ROUTES.HOME} className="relative z-10 flex w-fit items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-foreground text-primary">
            <Compass
              className="size-5 transition-transform duration-300 motion-safe:group-hover:rotate-45"
              aria-hidden="true"
            />
          </span>
          <span className="text-lg font-bold tracking-tight">PrepPath</span>
        </Link>

        <div className="relative z-10 my-auto max-w-lg py-12 lg:py-0">
          <h1 className="max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Structured PTE Academic prep, built for focus
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/80">
            Start practising all four skills in a calm, distraction-free workspace.
          </p>

          <div className="mt-9 space-y-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-950/50 text-white">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold">{feature.title}</h2>
                    <p className="mt-1 max-w-sm text-xs leading-5 text-white/75">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="relative z-10 text-xs text-white/75">
          PTE Academic available now · IELTS coming soon
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center bg-surface-low px-5 py-12 sm:px-8">
        <div className="w-full max-w-[390px]">{children}</div>
      </section>
    </main>
  );
}
