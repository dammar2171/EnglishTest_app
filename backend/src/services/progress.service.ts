import { AttemptModel } from "../models/attempt.model";
import { QuestionModel } from "../models/question.model";
import { SKILLS, type Skill } from "../types";

const TIME_ZONE = "Asia/Kathmandu";
const UTC_OFFSET = "+05:45";
const WEAK_BELOW = 60; // performance % under this is a weak skill
const DAY_MS = 24 * 60 * 60 * 1000;

interface AttemptRow {
  questionId: { toString(): string };
  skill: Skill;
  status: string;
  score?: number | null;
  maxScore?: number | null;
  createdAt: Date;
}

const percent = (part: number, whole: number) =>
  whole === 0 ? null : Math.round((part / whole) * 100);

// total score / total maximum score of the scored attempts
const performanceOf = (rows: AttemptRow[]) => {
  const scored = rows.filter((row) => row.status === "scored");

  return percent(
    scored.reduce((sum, row) => sum + (row.score ?? 0), 0),
    scored.reduce((sum, row) => sum + (row.maxScore ?? 0), 0),
  );
};

// rows are newest first, so the first one per question is the latest
const latestScored = (rows: AttemptRow[]) => {
  const latest = new Map<string, AttemptRow>();

  for (const row of rows) {
    const id = row.questionId.toString();
    if (row.status === "scored" && !latest.has(id)) latest.set(id, row);
  }

  return latest;
};

const loadData = async (userId: string) => {
  const [attempts, questions] = await Promise.all([
    AttemptModel.find({ userId })
      .select("questionId skill status score maxScore createdAt")
      .sort({ createdAt: -1 })
      .lean<AttemptRow[]>(),
    QuestionModel.find({ examType: "PTE" }).select("title type skill").lean(),
  ]);

  return { attempts, questions };
};

type ProgressData = Awaited<ReturnType<typeof loadData>>;

const buildSkills = ({ attempts, questions }: ProgressData) => {
  const latest = [...latestScored(attempts).values()];
  const attempted = new Set(attempts.map((row) => row.questionId.toString()));

  return SKILLS.map((skill) => {
    const skillQuestions = questions.filter((q) => q.skill === skill);
    const done = skillQuestions.filter((q) => attempted.has(q._id.toString())).length;

    return {
      skill,
      performance: performanceOf(latest.filter((row) => row.skill === skill)),
      completion: percent(done, skillQuestions.length) ?? 0,
      totalAttempts: attempts.filter((row) => row.skill === skill).length,
    };
  });
};

const getSummary = async (userId: string) => {
  const data = await loadData(userId);
  const skills = buildSkills(data);
  const attempted = new Set(data.attempts.map((row) => row.questionId.toString()));
  const done = data.questions.filter((q) => attempted.has(q._id.toString())).length;

  return {
    overall: {
      performance: performanceOf([...latestScored(data.attempts).values()]),
      completion: percent(done, data.questions.length) ?? 0,
      totalAttempts: data.attempts.length,
    },
    skills,
    weakSkills: skills
      .filter((s) => s.performance !== null && s.performance < WEAK_BELOW)
      .map((s) => s.skill),
  };
};

const toLocalDate = (date: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(date);

const getTrend = async (userId: string, days: number) => {
  const firstDay = toLocalDate(new Date(Date.now() - (days - 1) * DAY_MS));

  const attempts = await AttemptModel.find({
    userId,
    createdAt: { $gte: new Date(`${firstDay}T00:00:00${UTC_OFFSET}`) },
  })
    .select("questionId skill status score maxScore createdAt")
    .sort({ createdAt: 1 })
    .lean<AttemptRow[]>();

  const byDate = new Map<string, AttemptRow[]>();

  for (const row of attempts) {
    const date = toLocalDate(row.createdAt);
    byDate.set(date, [...(byDate.get(date) ?? []), row]);
  }

  return [...byDate].map(([date, rows]) => ({
    date,
    attempts: rows.length,
    performance: performanceOf(rows),
  }));
};

const getRecommendations = async (userId: string) => {
  const data = await loadData(userId);
  const latest = latestScored(data.attempts);
  const attempted = new Set(data.attempts.map((row) => row.questionId.toString()));

  // not tried first, then lowest score, then "waiting for AI"
  const rank = (s: { performance: number | null; totalAttempts: number }) =>
    s.totalAttempts === 0 ? -1 : (s.performance ?? 101);

  return buildSkills(data)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, 3)
    .flatMap(({ skill, performance, totalAttempts }) => {
      const list = data.questions.filter((q) => q.skill === skill);
      const ratio = (id: string) => {
        const row = latest.get(id);
        return row?.maxScore ? (row.score ?? 0) / row.maxScore : 1;
      };

      // a new question if there is one, otherwise the weakest one
      const question =
        list.find((q) => !attempted.has(q._id.toString())) ??
        [...list].sort((a, b) => ratio(a._id.toString()) - ratio(b._id.toString()))[0];

      if (!question) return [];

      const reason =
        totalAttempts === 0
          ? "You haven't practised this skill yet"
          : performance === null
            ? "Keep practising this skill"
            : `Your score here is ${performance}%`;

      return [{ skill, reason, question }];
    });
};

export default { getSummary, getTrend, getRecommendations };