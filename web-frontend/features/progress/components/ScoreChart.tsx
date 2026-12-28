"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Panel } from "@/components/shared/Panel";
import type { TrendPoint } from "@/types/progress";

const shortDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" });

export function ScoreChart({ trend }: { trend: TrendPoint[] }) {
  const points = trend.filter((point) => point.performance !== null);

  return (
    <Panel className="space-y-4">
      <div>
        <h3 className="text-title-lg">Score over time</h3>
        <p className="text-body-sm text-muted-foreground">
          Practice estimate, last 30 days
        </p>
      </div>

      {points.length === 0 ? (
        <p className="py-12 text-center text-body-sm text-muted-foreground">
          No scored answers in this period yet.
        </p>
      ) : (
        <div className="h-64" role="img" aria-label="Line chart of your daily practice score">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points} margin={{ top: 8, right: 8, left: -16 }}>
              <CartesianGrid stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" tickFormatter={shortDate} fontSize={12} />
              <YAxis domain={[0, 100]} unit="%" fontSize={12} />
              <Tooltip labelFormatter={(label) => shortDate(String(label))} />
              <Line dataKey="performance" name="Score %" stroke="var(--chart-1)" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}