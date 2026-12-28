"use client";

import { useEffect, useState } from "react";
import { getErrorMessage } from "@/services/api";
import { getRecentAttempts } from "@/services/attempt.service";
import { getRecommendations, getSummary, getTrend } from "@/services/progress.service";
import type { Attempt, Recommendation, Summary, TrendPoint } from "@/types/progress";

interface DashboardData {
  summary: Summary;
  trend: TrendPoint[];
  recommendations: Recommendation[];
  attempts: Attempt[];
}

export function useDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let ignore = false; // don't update after leaving the page

    Promise.all([getSummary(), getTrend(), getRecommendations(), getRecentAttempts()])
      .then(([summary, trend, recommendations, attempts]) => {
        if (!ignore) setData({ summary, trend, recommendations, attempts });
      })
      .catch((err: unknown) => {
        if (!ignore) setError(getErrorMessage(err));
      });

    return () => {
      ignore = true;
    };
  }, [reloadCount]);

  const retry = () => {
    setError("");
    setReloadCount((count) => count + 1);
  };

  return { data, error, retry };
}