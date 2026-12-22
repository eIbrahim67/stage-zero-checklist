import { z } from "zod";

const STORAGE_KEY = "sizing-machine-field-test-v1";

const checklistSessionSchema = z.object({
  details: z.object({
    programVersion: z.string(),
    date: z.string(),
    testedBy: z.string(),
    secondPerson: z.string(),
  }),
  completed: z.record(z.string(), z.boolean()),
  notes: z.record(z.string(), z.string()),
});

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
    return result.success ? result.data : createEmptyChecklistSession();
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