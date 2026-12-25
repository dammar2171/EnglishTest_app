"use client";

import Link from "next/link";
import { Panel } from "@/components/shared/Panel";
import { Button, buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { FocusCards } from "@/features/progress/components/FocusCards";
import { RecentAttempts } from "@/features/progress/components/RecentAttempts";
import { ScoreChart } from "@/features/progress/components/ScoreChart";
import { SkillCards } from "@/features/progress/components/SkillCards";
import { StatCards } from "@/features/progress/components/StatCards";
import { useDashboard } from "@/features/progress/useDashboard";
import { useAuthStore } from "@/store/auth.store";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const { data, error, retry } = useDashboard();

  if (error) {
    return (
      <Panel className="space-y-4 text-center">
        <p role="alert" className="text-destructive">{error}</p>
        <Button onClick={retry}>Try again</Button>
      </Panel>
    );
  }

  if (!data) return <p role="status">Loading your dashboard...</p>;

  const { summary, trend, recommendations, attempts } = data;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-headline-md">Welcome back, {user?.name.split(" ")[0]}</h2>
        <p className="text-muted-foreground">Your PTE Academic practice summary.</p>
      </div>

      {summary.overall.totalAttempts === 0 ? (
        <Panel className="space-y-4 py-12 text-center">
          <h3 className="text-title-lg">No practice yet</h3>
          <p className="text-muted-foreground">Answer your first question to see your progress here.</p>
          <Link href={ROUTES.PRACTICE} className={buttonVariants()}>Start practice</Link>
        </Panel>
      ) : (
        <>
          <StatCards overall={summary.overall} />
          <SkillCards skills={summary.skills} />
          <ScoreChart trend={trend} />
          <FocusCards summary={summary} recommendations={recommendations} />
          <RecentAttempts attempts={attempts} />
        </>
      )}
    </div>
  );
}