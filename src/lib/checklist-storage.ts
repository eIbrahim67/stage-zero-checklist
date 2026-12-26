import { z } from "zod";

const STORAGE_KEY = "sizing-machine-field-test-v1";

export type ProblemRecord = {
  test: string;
  action: string;
  observation: string;
  fixed: boolean;
};

export type SignOffRecord = {
  name: string;
  date: string;
};

const problemRecordSchema = z.object({
  test: z.string(),
  action: z.string(),
  observation: z.string(),
  fixed: z.boolean(),
});

const createEmptyProblemRecord = (): ProblemRecord => ({
  test: "",
  action: "",
  observation: "",
  fixed: false,
});

const normalizeProblemRecords = (problems: readonly ProblemRecord[]): ProblemRecord[] =>
  Array.from({ length: 6 }, (_, index) => problems[index] ?? createEmptyProblemRecord());

const checklistSessionSchema = z.object({
  details: z.object({
    programVersion: z.string(),
    date: z.string(),
    testedBy: z.string(),
    secondPerson: z.string(),
  }),
  completed: z.record(z.string(), z.boolean()),
  notes: z.record(z.string(), z.string()),
  records: z.record(z.string(), z.string()).default({}),
  problems: z.array(problemRecordSchema).default([]),
  signOff: z.record(z.string(), z.object({ name: z.string(), date: z.string() })).default({}),
});

export type ChecklistSession = z.infer<typeof checklistSessionSchema>;

export type ChecklistSession = z.infer<typeof checklistSessionSchema>;

export function createEmptyChecklistSession(): ChecklistSession {
  return {
    details: {
      programVersion: "",
      date: "",
      testedBy: "",
      secondPerson: "",
    },
    completed: {},
    notes: {},
    records: {},
    problems: normalizeProblemRecords([]),
    signOff: {},
  };
}

export function loadChecklistSession(
  storage: Pick<Storage, "getItem"> = window.localStorage,
): ChecklistSession {
  try {
    const saved = storage.getItem(STORAGE_KEY);
    if (saved === null) return createEmptyChecklistSession();

    const parsed: unknown = JSON.parse(saved);
    const result = checklistSessionSchema.safeParse(parsed);
    if (!result.success) return createEmptyChecklistSession();

    return {
      ...result.data,
      problems: normalizeProblemRecords(result.data.problems),
    };
  } catch {
    return createEmptyChecklistSession();
  }
}

export function saveChecklistSession(
  session: ChecklistSession,
  storage: Pick<Storage, "setItem"> = window.localStorage,
): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(session));
    return true;
  } catch {
    return false;
  }
}