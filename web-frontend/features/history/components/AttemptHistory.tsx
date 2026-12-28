"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Clock, FileQuestion } from "lucide-react";
import { Panel } from "@/components/shared/Panel";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { ROUTES } from "@/constants/route";
import { SKILL_INFO, TYPE_LABELS } from "@/lib/pte";
import { cn } from "@/lib/utils";
import { getErrorMessage } from "@/services/api";
import { getAttemptById, getAttemptHistory, type AttemptHistoryPage } from "@/services/attempt.service";
import { SKILL_LABELS, SKILLS, type Attempt, type Skill } from "@/types/progress";

const PAGE_SIZE = 10;

const STATUS = {
  scored: { label: "Scored", style: "bg-secondary-container text-secondary-container-foreground" },
  pending: { label: "Pending", style: "bg-muted text-muted-foreground" },
  failed: { label: "Failed", style: "bg-destructive-container text-destructive-container-foreground" },
};

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const formatDuration = (sec?: number) => {
  if (sec == null) return null;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
};

function AttemptDetail({ attemptId, onClose }: { attemptId: string; onClose: () => void }) {
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getAttemptById(attemptId)
      .then((a) => { if (active) setAttempt(a); })
      .catch((err: unknown) => { if (active) setError(getErrorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [attemptId]);

  const question = typeof attempt?.questionId === "object" ? attempt.questionId : null;
  const optionText = (id?: string) => question?.options?.find((o) => o.id === id)?.text ?? id;

  return (
    <Sheet open onOpenChange={(open) => { if (!open) onClose(); }}>
      <SheetContent side="right" className="w-full gap-5 overflow-y-auto p-6 sm:max-w-lg">
        <SheetTitle>Attempt details</SheetTitle>

        {loading && <p role="status" className="text-body-sm text-muted-foreground">Loading attempt...</p>}
        {error && <p role="alert" className="text-body-sm text-destructive">{error}</p>}

        {attempt && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary-container px-2.5 py-1 text-label-sm font-medium text-primary-container-foreground">
                {SKILL_LABELS[attempt.skill]}
              </span>
              <span className="rounded-full bg-surface-low px-2.5 py-1 text-label-sm text-muted-foreground">
                {TYPE_LABELS[attempt.type]}
              </span>
              <span className={cn("rounded-full px-2.5 py-1 text-label-sm", STATUS[attempt.status].style)}>
                {STATUS[attempt.status].label}
              </span>
            </div>

            <div>
              <h3 className="text-title-lg text-foreground">{question?.title ?? "Question"}</h3>
              {question?.prompt && <p className="mt-1 text-body-sm text-muted-foreground">{question.prompt}</p>}
              <p className="mt-2 text-label-sm text-muted-foreground">{formatDate(attempt.createdAt)}</p>
            </div>

            {attempt.status === "scored" && attempt.maxScore != null && (
              <div className="rounded-lg border border-border bg-surface-low p-4">
                <p className="text-label-sm text-muted-foreground">Score</p>
                <p className="mt-1 text-headline-lg text-foreground">
                  {attempt.score}<span className="text-body-md text-muted-foreground"> / {attempt.maxScore}</span>
                </p>
              </div>
            )}

            {attempt.feedback?.summary && (
              <div>
                <p className="text-label-lg font-medium text-foreground">Feedback</p>
                <p className="mt-1 text-body-sm text-muted-foreground">{attempt.feedback.summary}</p>
              </div>
            )}
            {attempt.feedback?.grammar && attempt.feedback.grammar.length > 0 && (
              <div>
                <p className="text-label-lg font-medium text-foreground">Grammar</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-body-sm text-muted-foreground">
                  {attempt.feedback.grammar.map((g, i) => <li key={i}>{g}</li>)}
                </ul>
              </div>
            )}
            {attempt.feedback?.vocabulary && attempt.feedback.vocabulary.length > 0 && (
              <div>
                <p className="text-label-lg font-medium text-foreground">Vocabulary</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-body-sm text-muted-foreground">
                  {attempt.feedback.vocabulary.map((v, i) => <li key={i}>{v}</li>)}
                </ul>
              </div>
            )}

            {attempt.answer && (
              <div>
                <p className="text-label-lg font-medium text-foreground">Your answer</p>
                {attempt.answer.optionId && (
                  <p className="mt-1 text-body-sm text-foreground">{optionText(attempt.answer.optionId)}</p>
                )}
                {attempt.answer.order && (
                  <ol className="mt-2 list-decimal space-y-2 pl-5 text-body-sm text-foreground">
                    {attempt.answer.order.map((id, i) => <li key={i}>{optionText(id)}</li>)}
                  </ol>
                )}
                {attempt.answer.text && (
                  <p className="mt-1 whitespace-pre-line text-body-sm leading-6 text-foreground">{attempt.answer.text}</p>
                )}
                {!attempt.answer.optionId && !attempt.answer.order && !attempt.answer.text && attempt.audioUrl && (
                  <audio controls src={attempt.audioUrl} className="mt-2 w-full" />
                )}
              </div>
            )}

            {formatDuration(attempt.timeSpentSec) && (
              <p className="flex items-center gap-1.5 text-label-sm text-muted-foreground">
                <Clock size={14} />
                Time spent: {formatDuration(attempt.timeSpentSec)}
              </p>
            )}

            {question?._id && (
              <Link
                href={`${ROUTES.PRACTICE}/${attempt.skill}/${question._id}`}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-label-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Practise again
                <ArrowRight size={14} />
              </Link>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function AttemptHistory() {
  const [skill, setSkill] = useState<Skill | "all">("all");
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<{
    key: string;
    data: AttemptHistoryPage | null;
    error: string;
  }>({ key: "", data: null, error: "" });

  const key = `${skill}:${page}:${reload}`;

  useEffect(() => {
    let active = true;
    getAttemptHistory({
      skill: skill === "all" ? undefined : skill,
      page,
      limit: PAGE_SIZE,
    })
      .then((res) => { if (active) setResult({ key, data: res, error: "" }); })
      .catch((err: unknown) => { if (active) setResult({ key, data: null, error: getErrorMessage(err) }); });
    return () => { active = false; };
  }, [skill, page, key]);

  const loading = result.key !== key;
  const data = loading ? null : result.data;
  const error = loading ? "" : result.error;

  const selectSkill = (value: Skill | "all") => {
    setSkill(value);
    setPage(1);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-headline-md">History</h2>
          <p className="text-muted-foreground">Review your past practice attempts and feedback.</p>
        </div>
        {data && (
          <p className="text-body-sm text-muted-foreground">
            {data.total} {data.total === 1 ? "attempt" : "attempts"}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {(["all", ...SKILLS] as const).map((value) => {
          const active = skill === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => selectSkill(value)}
              aria-pressed={active}
              className={cn(
                "rounded-full px-4 py-1.5 text-label-lg transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {value === "all" ? "All skills" : SKILL_LABELS[value]}
            </button>
          );
        })}
      </div>

      {error ? (
        <Panel className="space-y-4 text-center">
          <p role="alert" className="text-destructive">{error}</p>
          <Button onClick={() => setReload((n) => n + 1)}>Try again</Button>
        </Panel>
      ) : loading ? (
        <p role="status">Loading history...</p>
      ) : !data || data.attempts.length === 0 ? (
        <Panel className="space-y-4 py-12 text-center">
          <FileQuestion className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
          <h3 className="text-title-lg">No attempts yet</h3>
          <p className="text-body-sm text-muted-foreground">Answer a question to see it here.</p>
          <Link
            href={ROUTES.PRACTICE}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-label-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start practice
            <ArrowRight size={14} />
          </Link>
        </Panel>
      ) : (
        <Panel className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[42rem] text-left text-body-sm">
              <thead className="border-b border-border text-label-sm text-muted-foreground">
                <tr>
                  {["Question", "Skill", "Type", "Date", "Score", "Status", ""].map((heading, i) => (
                    <th key={i} scope="col" className="py-2 pr-4">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.attempts.map((attempt) => {
                  const title = typeof attempt.questionId === "object" ? attempt.questionId?.title : undefined;
                  return (
                    <tr
                      key={attempt._id}
                      onClick={() => setSelected(attempt._id)}
                      className="cursor-pointer transition-colors hover:bg-surface-low"
                    >
                      <td className="py-3 pr-4 text-label-lg text-foreground">{title ?? "Question"}</td>
                      <td className="py-3 pr-4">{SKILL_INFO[attempt.skill].label}</td>
                      <td className="py-3 pr-4">{TYPE_LABELS[attempt.type]}</td>
                      <td className="py-3 pr-4">{formatDate(attempt.createdAt)}</td>
                      <td className="py-3 pr-4 font-mono">
                        {attempt.status === "scored" ? `${attempt.score}/${attempt.maxScore}` : "—"}
                      </td>
                      <td className="py-3">
                        <span className={cn("rounded-full px-2 py-1 text-label-sm", STATUS[attempt.status].style)}>
                          {STATUS[attempt.status].label}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <ChevronRight className="inline size-4 text-muted-foreground" aria-hidden="true" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {data.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-border pt-4 text-body-sm text-muted-foreground">
              <p>Page {data.page} of {data.totalPages}</p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="gap-1"
                >
                  <ChevronLeft size={15} />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= data.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="gap-1"
                >
                  Next
                  <ChevronRight size={15} />
                </Button>
              </div>
            </div>
          )}
        </Panel>
      )}

      {selected && <AttemptDetail attemptId={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
