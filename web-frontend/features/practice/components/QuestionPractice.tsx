"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ChevronDown, ChevronUp, Clock, Mic, RotateCcw, Square } from "lucide-react";
import { Panel } from "@/components/shared/Panel";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/route";
import { formatCountdown, isTimeRunningLow, QUESTION_TIME_LIMITS_SEC } from "@/lib/pte";
import { getErrorMessage } from "@/services/api";
import { submitAnswer, submitAudio } from "@/services/attempt.service";
import { getQuestionById } from "@/services/question.service";
import { SKILL_LABELS, TYPE_LABELS, type Attempt, type Question, type Skill } from "@/types/progress";

function ResultPanel({ attempt }: { attempt: Attempt }) {
  const scored = attempt.status === "scored" && attempt.maxScore != null;
  return (
    <Panel className="space-y-4">
      <div>
        <p className="text-label-sm font-medium uppercase tracking-[0.14em] text-primary">Result</p>
        <h3 className="mt-2 text-title-lg text-foreground">
          {attempt.status === "scored"
            ? "Answer scored"
            : attempt.status === "pending"
              ? "Submission received"
              : "Scoring failed"}
        </h3>
      </div>

      {scored ? (
        <div className="flex items-baseline gap-2">
          <span className="text-headline-lg text-foreground">{attempt.score}</span>
          <span className="text-body-md text-muted-foreground">/ {attempt.maxScore}</span>
        </div>
      ) : (
        <p className="text-body-sm text-muted-foreground">
          {attempt.status === "pending"
            ? "Your response was saved. AI feedback will appear here when scoring completes."
            : "We couldn't score this attempt. Please try again."}
        </p>
      )}

      {attempt.feedback?.summary && (
        <div>
          <p className="text-label-lg font-medium text-foreground">Summary</p>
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
    </Panel>
  );
}

function McqAnswer({
  question,
  disabled,
  onSubmit,
}: {
  question: Question;
  disabled: boolean;
  onSubmit: (answer: { optionId: string }) => void;
}) {
  const [selected, setSelected] = useState("");
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {(question.options ?? []).map((opt) => (
          <label
            key={opt.id}
            className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-body-sm transition-colors ${
              selected === opt.id
                ? "border-primary bg-primary/5 text-foreground"
                : "border-border bg-card text-foreground hover:border-primary/30"
            }`}
          >
            <input
              type="radio"
              name="mcq"
              value={opt.id}
              checked={selected === opt.id}
              onChange={() => setSelected(opt.id)}
              disabled={disabled}
              className="mt-0.5 accent-[var(--primary)]"
            />
            <span>
              <span className="font-medium">{opt.id}.</span> {opt.text}
            </span>
          </label>
        ))}
      </div>
      <Button disabled={disabled || !selected} onClick={() => onSubmit({ optionId: selected })}>
        {disabled ? "Submitting..." : "Submit answer"}
      </Button>
    </div>
  );
}

function ReorderAnswer({
  question,
  disabled,
  onSubmit,
}: {
  question: Question;
  disabled: boolean;
  onSubmit: (answer: { order: string[] }) => void;
}) {
  const [order, setOrder] = useState<string[]>(() => (question.options ?? []).map((o) => o.id));
  const optionMap = useMemo(() => new Map((question.options ?? []).map((o) => [o.id, o.text])), [question.options]);

  const move = (index: number, dir: -1 | 1) => {
    setOrder((prev) => {
      const next = [...prev];
      const j = index + dir;
      if (j < 0 || j >= next.length) return prev;
      const a = next[index];
      const b = next[j];
      next[index] = b;
      next[j] = a;
      return next;
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-body-sm text-muted-foreground">Use the arrows to place the paragraphs in the correct order.</p>
      <div className="space-y-2">
        {order.map((id, index) => (
          <div key={id} className="flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3">
            <div className="flex shrink-0 flex-col gap-1">
              <button
                type="button"
                aria-label="Move up"
                disabled={disabled || index === 0}
                onClick={() => move(index, -1)}
                className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
              >
                <ChevronUp size={16} />
              </button>
              <button
                type="button"
                aria-label="Move down"
                disabled={disabled || index === order.length - 1}
                onClick={() => move(index, 1)}
                className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
              >
                <ChevronDown size={16} />
              </button>
            </div>
            <div className="min-w-0">
              <span className="text-label-sm font-medium text-primary">{index + 1}.</span>
              <p className="mt-1 text-body-sm text-foreground">{optionMap.get(id)}</p>
            </div>
          </div>
        ))}
      </div>
      <Button disabled={disabled} onClick={() => onSubmit({ order })}>
        {disabled ? "Submitting..." : "Submit answer"}
      </Button>
    </div>
  );
}

function DictationAnswer({
  disabled,
  onSubmit,
}: {
  disabled: boolean;
  onSubmit: (answer: { text: string }) => void;
}) {
  const [text, setText] = useState("");
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="dictation" className="mb-1.5 block text-label-lg font-medium text-foreground">
          Your transcription
        </label>
        <textarea
          id="dictation"
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
          rows={4}
          placeholder="Type what you heard..."
          className="w-full rounded-lg border border-input bg-card px-3 py-2 text-body-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>
      <Button disabled={disabled || !text.trim()} onClick={() => onSubmit({ text: text.trim() })}>
        {disabled ? "Submitting..." : "Submit answer"}
      </Button>
    </div>
  );
}

function EssayAnswer({
  text,
  onTextChange,
  disabled,
  timeLeftSec,
  timeLimitSec,
  onSubmit,
}: {
  text: string;
  onTextChange: (text: string) => void;
  disabled: boolean;
  timeLeftSec: number | null;
  timeLimitSec: number | null;
  onSubmit: (answer: { text: string }) => void;
}) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const expired = timeLeftSec === 0;
  const low = timeLeftSec !== null && timeLimitSec !== null && isTimeRunningLow(timeLeftSec, timeLimitSec);
  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="essay" className="block text-label-lg font-medium text-foreground">
            Your essay
          </label>
          <div className="flex items-center gap-3">
            {timeLeftSec !== null && (
              <span
                className={`inline-flex items-center gap-1.5 text-base font-semibold tabular-nums ${
                  low ? "text-destructive" : "text-emerald-600"
                }`}
              >
                <Clock size={16} />
                {formatCountdown(timeLeftSec)} left
              </span>
            )}
            <span className="text-label-sm text-muted-foreground">{words} words</span>
          </div>
        </div>
        <textarea
          id="essay"
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          disabled={disabled || expired}
          rows={14}
          placeholder="Write your response here (200–300 words)..."
          className="w-full rounded-lg border border-input bg-card px-3 py-2 text-body-sm leading-6 text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-70"
        />
      </div>
      {expired && (
        <p role="status" className="text-body-sm text-destructive">
          {text.trim()
            ? "Time is up. Writing has stopped and your essay is being submitted."
            : "Time is up. Writing has stopped and no answer was entered."}
        </p>
      )}
      <Button disabled={disabled || !text.trim()} onClick={() => onSubmit({ text: text.trim() })}>
        {disabled ? "Submitting..." : "Submit essay"}
      </Button>
    </div>
  );
}

function ReadAloudAnswer({
  questionId,
  disabled,
  onSubmitted,
  onError,
}: {
  questionId: string;
  disabled: boolean;
  onSubmitted: (a: Attempt) => void;
  onError: (msg: string) => void;
}) {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      recorderRef.current?.stream.getTracks().forEach((t) => t.stop());
    };
  }, [audioUrl]);

  const start = async () => {
    onError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        setAudioBlob(blob);
        setAudioUrl((prev) => { if (prev) URL.revokeObjectURL(prev); return URL.createObjectURL(blob); });
        stream.getTracks().forEach((t) => t.stop());
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
    } catch {
      onError("Microphone access is required to record your answer.");
    }
  };

  const stop = () => {
    recorderRef.current?.stop();
    setRecording(false);
  };

  const reset = () => {
    setAudioBlob(null);
    setAudioUrl((prev) => { if (prev) URL.revokeObjectURL(prev); return null; });
  };

  const submit = async () => {
    if (!audioBlob) return;
    setSubmitting(true);
    onError("");
    try {
      const form = new FormData();
      form.append("questionId", questionId);
      const ext = audioBlob.type.includes("ogg") ? "ogg" : audioBlob.type.includes("mp4") ? "mp4" : "webm";
      form.append("audio", audioBlob, `recording.${ext}`);
      const attempt = await submitAudio(form);
      onSubmitted(attempt);
    } catch (err) {
      onError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const busy = disabled || submitting;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {!recording ? (
          <Button type="button" onClick={start} disabled={busy} className="gap-2">
            <Mic size={16} />
            {audioBlob ? "Record again" : "Start recording"}
          </Button>
        ) : (
          <Button type="button" variant="destructive" onClick={stop} className="gap-2">
            <Square size={16} />
            Stop recording
          </Button>
        )}
        {audioBlob && !recording && (
          <Button type="button" variant="outline" onClick={reset} disabled={busy} className="gap-2">
            <RotateCcw size={16} />
            Clear
          </Button>
        )}
      </div>

      {recording && (
        <p className="flex items-center gap-2 text-body-sm text-destructive">
          <span className="inline-block size-2 rounded-full bg-destructive" />
          Recording...
        </p>
      )}

      {audioUrl && !recording && (
        <audio controls src={audioUrl} className="w-full" />
      )}

      <Button onClick={submit} disabled={busy || !audioBlob || recording}>
        {submitting ? "Submitting..." : "Submit recording"}
      </Button>
    </div>
  );
}

export function QuestionPractice({ skill, questionId }: { skill: Skill; questionId: string }) {
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Attempt | null>(null);
  const [essayText, setEssayText] = useState("");
  const [timeLeftSec, setTimeLeftSec] = useState<number | null>(null);
  const [session, setSession] = useState(0);
  const [timedOut, setTimedOut] = useState(false);
  const startedAtRef = useRef<number | null>(null);
  const autoSubmittedRef = useRef(false);
  const essayTextRef = useRef(essayText);
  const submitRef = useRef<(answer: { text: string }) => Promise<void>>(async () => {});

  const timeLimitSec = question ? (QUESTION_TIME_LIMITS_SEC[question.type] ?? null) : null;

  useEffect(() => {
    let ignore = false;
    getQuestionById(questionId)
      .then((q) => {
        if (ignore) return;
        setQuestion(q);
        autoSubmittedRef.current = false;
        setTimedOut(false);
        setTimeLeftSec(QUESTION_TIME_LIMITS_SEC[q.type] ?? null);
      })
      .catch((err: unknown) => { if (!ignore) setError(getErrorMessage(err)); })
      .finally(() => { if (!ignore) setLoading(false); });
    return () => { ignore = true; };
  }, [questionId]);

  useEffect(() => {
    essayTextRef.current = essayText;
  }, [essayText]);

  const handleSubmit = useCallback(
    async (answer: { optionId?: string; order?: string[]; text?: string }) => {
      if (!question || submitting || timedOut) return;
      setSubmitting(true);
      setSubmitError("");
      const elapsedSec = startedAtRef.current != null
        ? Math.min(timeLimitSec ?? Number.MAX_SAFE_INTEGER, Math.max(0, Math.round((Date.now() - startedAtRef.current) / 1000)))
        : undefined;
      try {
        const attempt = await submitAnswer({
          questionId: question._id,
          answer,
          ...(elapsedSec != null && { timeSpentSec: elapsedSec }),
        });
        setResult(attempt);
      } catch (err) {
        setSubmitError(getErrorMessage(err));
      } finally {
        setSubmitting(false);
      }
    },
    [question, submitting, timedOut, timeLimitSec],
  );

  useEffect(() => {
    submitRef.current = (answer) => handleSubmit(answer);
  }, [handleSubmit]);

  useEffect(() => {
    if (!timeLimitSec || result || timedOut) return;
    startedAtRef.current = Date.now();
    const deadline = startedAtRef.current + timeLimitSec * 1000;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setTimeLeftSec(remaining);
      if (remaining === 0) {
        window.clearInterval(timer);
        if (autoSubmittedRef.current) return;
        autoSubmittedRef.current = true;
        if (question?.type === "ESSAY") {
          const text = essayTextRef.current.trim();
          if (text) {
            void submitRef.current({ text });
          } else {
            setTimedOut(true);
          }
        } else {
          setTimedOut(true);
        }
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timeLimitSec, result, session, timedOut, question?.type]);

  if (loading) return <p role="status">Loading question...</p>;

  if (error || !question) {
    return (
      <Panel className="space-y-4">
        <p role="alert" className="text-destructive">{error || "Question not found."}</p>
        <Link href={`${ROUTES.PRACTICE}/${skill}`} className="text-label-lg text-primary hover:underline">
          Back to {SKILL_LABELS[skill]}
        </Link>
      </Panel>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href={`${ROUTES.PRACTICE}/${skill}`}
          className="inline-flex items-center gap-2 text-label-lg text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} />
          Back to {SKILL_LABELS[skill]}
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary-container px-2.5 py-1 text-label-sm font-medium text-primary-container-foreground">
            {SKILL_LABELS[question.skill]}
          </span>
          <span className="rounded-full bg-surface-low px-2.5 py-1 text-label-sm text-muted-foreground">
            {TYPE_LABELS[question.type]}
          </span>
        </div>

        <h2 className="mt-3 text-headline-md text-foreground">{question.title}</h2>
        <p className="mt-2 max-w-3xl text-body-md text-muted-foreground">{question.prompt}</p>
      </div>

      {question.content?.passage && (
        <Panel>
          <p className="text-label-sm font-medium uppercase tracking-[0.14em] text-primary">Passage</p>
          <p className="mt-3 whitespace-pre-line text-body-md leading-7 text-foreground">{question.content.passage}</p>
        </Panel>
      )}

      {question.content?.audioUrl && (
        <Panel>
          <p className="text-label-sm font-medium uppercase tracking-[0.14em] text-primary">Audio</p>
          <audio controls src={question.content.audioUrl} className="mt-3 w-full" />
        </Panel>
      )}

      {question.content?.text && question.type === "READ_ALOUD" && (
        <Panel>
          <p className="text-label-sm font-medium uppercase tracking-[0.14em] text-primary">Text</p>
          <p className="mt-3 whitespace-pre-line text-body-md leading-7 text-foreground">{question.content.text}</p>
        </Panel>
      )}

      <Panel>
        <p className="mb-4 text-label-sm font-medium uppercase tracking-[0.14em] text-primary">Your answer</p>

        {result ? (
          <div className="space-y-4">
            <ResultPanel attempt={result} />
            <div className="flex flex-wrap gap-3">
              <Link
                href={`${ROUTES.PRACTICE}/${skill}`}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-label-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                More {SKILL_LABELS[skill].toLowerCase()} questions
              </Link>
              <Button
                variant="outline"
                onClick={() => {
                  setResult(null);
                  setSubmitError("");
                  setEssayText("");
                  setTimedOut(false);
                  setTimeLeftSec(timeLimitSec);
                  autoSubmittedRef.current = false;
                  setSession((prev) => prev + 1);
                }}
              >
                Try again
              </Button>
            </div>
          </div>
        ) : timedOut ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-title-lg text-foreground">Time is up</h3>
              <p role="alert" className="text-body-sm text-destructive">
                You did not finish within the time limit. This attempt counts as 0 marks.
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-headline-lg text-foreground">0</span>
                <span className="text-body-md text-muted-foreground">marks</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`${ROUTES.PRACTICE}/${skill}`}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-label-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                More {SKILL_LABELS[skill].toLowerCase()} questions
              </Link>
              <Button
                variant="outline"
                onClick={() => {
                  setSubmitError("");
                  setEssayText("");
                  setTimedOut(false);
                  setTimeLeftSec(timeLimitSec);
                  autoSubmittedRef.current = false;
                  setSession((prev) => prev + 1);
                }}
              >
                Try again
              </Button>
            </div>
          </div>
        ) : (
          <>
            {timeLeftSec !== null && question.type !== "ESSAY" && (
              <div className={`mb-4 flex items-center justify-between gap-3 rounded-lg border px-4 py-3 ${timeLimitSec !== null && isTimeRunningLow(timeLeftSec, timeLimitSec) ? "border-destructive/30 bg-destructive/5" : "border-emerald-500/30 bg-emerald-500/5"}`}>
                <span className="text-label-lg font-medium text-foreground">Time remaining</span>
                <span className={`inline-flex items-center gap-2 text-xl font-bold tabular-nums ${timeLimitSec !== null && isTimeRunningLow(timeLeftSec, timeLimitSec) ? "text-destructive" : "text-emerald-600"}`}>
                  <Clock size={18} />
                  {formatCountdown(timeLeftSec)}
                </span>
              </div>
            )}
            {question.type === "MCQ_SINGLE" && (
              <McqAnswer question={question} disabled={submitting || timedOut} onSubmit={handleSubmit} />
            )}
            {question.type === "REORDER_PARAGRAPHS" && (
              <ReorderAnswer question={question} disabled={submitting || timedOut} onSubmit={handleSubmit} />
            )}
            {question.type === "WRITE_FROM_DICTATION" && (
              <DictationAnswer disabled={submitting} onSubmit={handleSubmit} />
            )}
            {question.type === "ESSAY" && (
              <EssayAnswer
                text={essayText}
                onTextChange={setEssayText}
                disabled={submitting}
                timeLeftSec={timeLeftSec}
                timeLimitSec={timeLimitSec}
                onSubmit={handleSubmit}
              />
            )}
            {question.type === "READ_ALOUD" && (
              <ReadAloudAnswer
                questionId={question._id}
                disabled={submitting}
                onSubmitted={setResult}
                onError={setSubmitError}
              />
            )}
            {submitError && <p role="alert" className="mt-4 text-body-sm text-destructive">{submitError}</p>}
          </>
        )}
      </Panel>
    </div>
  );
}
