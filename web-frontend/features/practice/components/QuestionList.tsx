"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Panel } from "@/components/shared/Panel";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { getErrorMessage } from "@/services/api";
import { getQuestions } from "@/services/question.service";
import { SKILL_LABELS, TYPE_LABELS, type Question, type Skill } from "@/types/progress";

export function QuestionList({ skill }: { skill: Skill }) {
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;
    getQuestions({ skill })
      .then((data) => {
        if (!ignore) setQuestions(data);
      })
      .catch((err: unknown) => {
        if (!ignore) setError(getErrorMessage(err));
      });
    return () => {
      ignore = true;
    };
  }, [skill, reload]);

  if (error) {
    return (
      <Panel className="space-y-4 text-center">
        <p role="alert" className="text-destructive">{error}</p>
        <Button onClick={() => { setError(""); setQuestions(null); setReload((n) => n + 1); }}>Try again</Button>
      </Panel>
    );
  }

  if (!questions) return <p role="status">Loading questions...</p>;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-label-sm font-medium uppercase tracking-[0.14em] text-primary">Practice</p>
        <h2 className="mt-2 text-headline-md text-foreground">{SKILL_LABELS[skill]}</h2>
        <p className="mt-1 text-muted-foreground">Pick a question to begin.</p>
      </div>

      {questions.length === 0 ? (
        <Panel className="py-10 text-center">
          <p className="text-muted-foreground">No questions available for this skill yet.</p>
        </Panel>
      ) : (
        <div className="space-y-3">
          {questions.map((q) => (
            <Panel key={q._id} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-title-md text-foreground">{q.title}</h3>
                  <span className="rounded-full bg-surface-low px-2 py-1 text-label-sm text-muted-foreground">
                    {TYPE_LABELS[q.type]}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-body-sm text-muted-foreground">{q.prompt}</p>
              </div>
              <Link
                href={`${ROUTES.PRACTICE}/${skill}/${q._id}`}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-label-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Start
                <ArrowRight size={14} />
              </Link>
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}
