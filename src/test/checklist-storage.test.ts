import { beforeEach, describe, expect, it } from "vitest";

import {
  createEmptyChecklistSession,
  loadChecklistSession,
  saveChecklistSession,
} from "@/lib/checklist-storage";

describe("checklist progress storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("keeps session details, completed checks, and notes on this device", () => {
    const session = {
      details: {
        programVersion: "a1b2c3d",
        date: "2026-12-22",
        testedBy: "Alex",
        secondPerson: "Sam",
      },
      completed: { "prestart-1": true },
      notes: { "prestart-1": "Imported and downloaded." },
    };

    expect(saveChecklistSession(session)).toBe(true);
    expect(loadChecklistSession()).toEqual(session);
  });

  it("starts with a blank checklist when saved data is unreadable", () => {
    localStorage.setItem("sizing-machine-field-test-v1", "not valid JSON");

    expect(loadChecklistSession()).toEqual(createEmptyChecklistSession());
  });
});