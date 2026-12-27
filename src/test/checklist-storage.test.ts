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
      ...createEmptyChecklistSession(),
      details: {
        programVersion: "a1b2c3d",
        date: "2026-12-22",
        testedBy: "Alex",
        secondPerson: "Sam",
      },
      completed: { "prestart-1": true },
      notes: { "prestart-1": "Imported and downloaded." },
      records: { "winder-travel-at-rest": "2.4 m" },
      problems: [
        {
          test: "Station 1 STOP",
          action: "Pressed STOP",
          observation: "Input stayed TRUE",
          fixed: true,
        },
        ...createEmptyChecklistSession().problems.slice(1),
      ],
      signOff: { "stage-0a-signoff": { name: "Alex", date: "2026-12-22" } },
    };

    expect(saveChecklistSession(session)).toBe(true);
    expect(loadChecklistSession()).toEqual(session);
  });

  it("starts with a blank checklist when saved data is unreadable", () => {
    localStorage.setItem("sizing-machine-field-test-v1", "not valid JSON");

    expect(loadChecklistSession()).toEqual(createEmptyChecklistSession());
  });

  it("preserves existing sessions and adds the new fields when upgrading saved data", () => {
    localStorage.setItem(
      "sizing-machine-field-test-v1",
      JSON.stringify({
        details: {
          programVersion: "old-build",
          date: "2026-12-22",
          testedBy: "Alex",
          secondPerson: "Sam",
        },
        completed: { "prestart-1": true },
        notes: { "prestart-1": "Keep this note." },
      }),
    );

    const loaded = loadChecklistSession();

    expect(loaded.details.programVersion).toBe("old-build");
    expect(loaded.completed["prestart-1"]).toBe(true);
    expect(loaded.notes["prestart-1"]).toBe("Keep this note.");
    expect(loaded.records).toEqual({});
    expect(loaded.problems).toHaveLength(6);
    expect(loaded.signOff).toEqual({});
  });
});