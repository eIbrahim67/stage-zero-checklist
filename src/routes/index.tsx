import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { FieldTestSupplement } from "@/components/field-test-supplement";
import {
  createEmptyChecklistSession,
  loadChecklistSession,
  saveChecklistSession,
  type ChecklistSession,
} from "@/lib/checklist-storage";

import { BASELINE_CHECK, CHECK_IDS, PRE_START_CHECKS, STATIONS } from "@/lib/checklist-data";

function CheckToggle({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="field-check-toggle">
      <input
        aria-label={`Mark ${label} OK`}
        checked={checked}
        onChange={(event) => onChange(event.currentTarget.checked)}
        type="checkbox"
      />
      <span>OK</span>
    </label>
  );
}

function NotesField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const fieldId = `notes-${id}`;

  return (
    <div className="field-note-wrap">
      <label className="field-notes-label" htmlFor={fieldId}>
        Notes · {label}
      </label>
      <textarea
        className="field-notes"
        id={fieldId}
        onChange={(event) => onChange(event.currentTarget.value)}
        placeholder="If it does not match, record exactly what you saw and stop."
        rows={1}
        value={value}
      />
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Field Test Log — Sizing Machine Retrofit" },
      {
        name: "description",
        content:
          "Record machine safety, input, output, logic, drive, measurement, problem, sign-off and reference checks for the sizing machine retrofit.",
      },
      { property: "og:title", content: "Field Test Log — Sizing Machine Retrofit" },
      {
        property: "og:description",
        content:
          "A complete local checklist for sizing machine operator-control field tests, saved on this device.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChecklistHome,
});

function ChecklistHome() {
  const [session, setSession] = useState<ChecklistSession>(createEmptyChecklistSession);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isSaved, setIsSaved] = useState(true);

  useEffect(() => {
    setSession(loadChecklistSession());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    setIsSaved(saveChecklistSession(session));
  }, [isHydrated, session]);

  const completedCount = CHECK_IDS.filter((id) => session.completed[id] === true).length;
  const progress = Math.round((completedCount / CHECK_IDS.length) * 100);

  const updateDetail = (key: keyof ChecklistSession["details"], value: string) => {
    setSession((current) => ({
      ...current,
      details: { ...current.details, [key]: value },
    }));
  };

  const updateCheck = (id: string, checked: boolean) => {
    setSession((current) => ({
      ...current,
      completed: { ...current.completed, [id]: checked },
    }));
  };

  const updateNote = (id: string, value: string) => {
    setSession((current) => ({
      ...current,
      notes: { ...current.notes, [id]: value },
    }));
  };

  const startNewTest = () => {
    const confirmed = window.confirm(
      "Start a new test? This clears the saved details, check marks, and notes on this device.",
    );
    if (confirmed) setSession(createEmptyChecklistSession());
  };

  return (
    <div className="field-shell">
      <header className="field-topbar">
        <div className="field-topbar-inner">
          <div className="field-wordmark">
            <span aria-hidden="true" className="field-wordmark-mark">
              FT
            </span>
            <span>Operator controls · Field test</span>
          </div>
          <div className="field-save-state" data-saved={isSaved} role="status">
            <span aria-hidden="true" className="field-save-dot" />
            <span>{isSaved ? "Saved on this device" : "Could not save on this device"}</span>
          </div>
        </div>
      </header>

      <main className="field-main">
        <section aria-labelledby="page-title" className="field-hero">
          <div>
            <p className="field-eyebrow">Sizing machine retrofit · +P1 / +P2</p>
            <h1 id="page-title">Field test log</h1>
            <p className="field-hero-copy">
              Beam hold, beam lift, reed, catch bar, safety bar, tension switches and station
              buttons — checked on the real machine.
            </p>
          </div>
          <div className="field-progress-card">
            <p className="field-progress-label">Checklist completion</p>
            <div aria-live="polite" className="field-progress-value">
              <strong>{String(completedCount).padStart(2, "0")}</strong>
              <span>/ {String(CHECK_IDS.length).padStart(2, "0")}</span>
            </div>
            <div
              aria-label={`${progress}% of checks marked OK`}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={progress}
              className="field-progress-track"
              role="progressbar"
            >
              <div className="field-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <p className="field-progress-hint">Checks marked OK · {progress}% complete</p>
          </div>
        </section>

        <section aria-labelledby="session-heading" className="field-section">
          <div className="field-section-heading">
            <div className="field-section-heading-main">
              <span aria-hidden="true" className="field-section-number">
                ID
              </span>
              <div>
                <h2 className="field-section-title" id="session-heading">
                  Test session
                </h2>
                <p className="field-section-description">
                  Identify the program and people present for this test.
                </p>
              </div>
            </div>
            <button className="field-reset-button" onClick={startNewTest} type="button">
              <span aria-hidden="true">↻</span> Start new test
            </button>
          </div>

          <div className="field-details-grid">
            <label>
              <span className="field-input-label">Program version (git commit)</span>
              <input
                autoComplete="off"
                className="field-input"
                onChange={(event) => updateDetail("programVersion", event.currentTarget.value)}
                placeholder="Commit hash"
                value={session.details.programVersion}
              />
            </label>
            <label>
              <span className="field-input-label">Date</span>
              <input
                className="field-input"
                onChange={(event) => updateDetail("date", event.currentTarget.value)}
                type="date"
                value={session.details.date}
              />
            </label>
            <label>
              <span className="field-input-label">Tested by</span>
              <input
                autoComplete="name"
                className="field-input"
                onChange={(event) => updateDetail("testedBy", event.currentTarget.value)}
                placeholder="Name"
                value={session.details.testedBy}
              />
            </label>
            <label>
              <span className="field-input-label">Second person</span>
              <input
                autoComplete="off"
                className="field-input"
                onChange={(event) => updateDetail("secondPerson", event.currentTarget.value)}
                placeholder="Name"
                value={session.details.secondPerson}
              />
            </label>
          </div>
        </section>

        <section aria-labelledby="safety-heading" className="field-section field-danger">
          <div className="field-section-heading">
            <div className="field-section-heading-main">
              <span aria-hidden="true" className="field-section-number">
                !
              </span>
              <div>
                <p className="field-section-kicker">Read before every session</p>
                <h2 className="field-section-title" id="safety-heading">
                  Safety notes
                </h2>
              </div>
            </div>
          </div>
          <ul className="field-safety-list">
            <li>
              There is no hard-wired emergency stop on the new panel yet (folio 4 is not built).
              The STOP buttons are only a PLC input. The breakers are the emergency stop: keep a
              second person at +P1 with a hand on them — -Q88 beam hold, -Q89 reed, -Q74 the 110 V
              branch for the lift valves and the motor contactors.
            </li>
            <li>
              Drive breakers -Q20, -Q30 and -Q40 stay OFF for Stage 0 and Stage 1.
            </li>
            <li>
              Forcing an output bypasses the whole program, including the end limits: on this
              machine the limits act only through the PLC inputs. Short bumps only, never let a
              forced motor run to an end.
            </li>
            <li>
              Never force the lift&apos;s UP (-Y80) and DOWN (-Y90) together. The valves have no
              interlock of their own.
            </li>
            <li>
              Until you know what the lift valve does with both solenoids off (Stage 0B, step 3),
              nobody under the arms while a beam is lifted.
            </li>
            <li>
              Nobody&apos;s hands at the beam, the drive flanges, the comb or the arms while anything
              is being operated.
            </li>
          </ul>
        </section>

        <section aria-labelledby="instructions-heading" className="field-section">
          <div className="field-section-heading">
            <div className="field-section-heading-main">
              <span aria-hidden="true" className="field-section-number">
                i
              </span>
              <div>
                <h2 className="field-section-title" id="instructions-heading">
                  How to use these sheets
                </h2>
                <p className="field-section-description">
                  Follow the source sheet in order; record mismatches before continuing.
                </p>
              </div>
            </div>
          </div>
          <ol className="field-instructions-list">
            <li>
              Work in order: Stage 0 wiring (CPU in STOP) → Stage 1 logic (CPU in RUN, drives off)
              → Stage 2 later, once the drives are commissioned.
            </li>
            <li>
              Tick the box only when the reading matches exactly. If it doesn&apos;t, stop, write what
              you saw in Notes, and don&apos;t work around it.
            </li>
            <li>
              TRUE / FALSE are what the TIA watch table shows. Addresses ending in :P are read
              straight from the module; use them in Stage 0, because with the CPU in STOP the normal
              %I image does not update.
            </li>
            <li>
              Values marked Record are unknowns only the machine can answer — collect them on the
              last page.
            </li>
          </ol>
        </section>

        <section aria-labelledby="prestart-heading" className="field-section">
          <div className="field-section-heading">
            <div className="field-section-heading-main">
              <span aria-hidden="true" className="field-section-number">
                00
              </span>
              <div>
                <p className="field-section-kicker">Before you start</p>
                <h2 className="field-section-title" id="prestart-heading">
                  Pre-start checks
                </h2>
                <p className="field-section-description">
                  Confirm every item before beginning the input checks.
                </p>
              </div>
            </div>
            <span className="field-count-chip">{PRE_START_CHECKS.length} checks</span>
          </div>

          <div className="field-prestart-list">
            {PRE_START_CHECKS.map((check, index) => {
              const isComplete = session.completed[check.id] === true;

              return (
                <article
                  className="field-prestart-row"
                  data-complete={isComplete}
                  key={check.id}
                >
                  <div className="field-prestart-text">
                    <span aria-hidden="true" className="field-item-number">
                      {index + 1}
                    </span>
                    <span className="field-prestart-copy">{check.label}</span>
                  </div>
                  <CheckToggle
                    checked={isComplete}
                    label={`Before you start, item ${index + 1}`}
                    onChange={(checked) => updateCheck(check.id, checked)}
                  />
                  <NotesField
                    id={check.id}
                    label={`before-start item ${index + 1}`}
                    onChange={(value) => updateNote(check.id, value)}
                    value={session.notes[check.id] ?? ""}
                  />
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="stage-heading" className="field-section">
          <div className="field-section-heading">
            <div className="field-section-heading-main">
              <span aria-hidden="true" className="field-section-number">
                0A
              </span>
              <div>
                <p className="field-section-kicker">Inputs · CPU in STOP</p>
                <h2 className="field-section-title" id="stage-heading">
                  Stage 0A — Inputs
                </h2>
                <p className="field-section-description">
                  In a TIA watch table, monitor the addresses below with :P. Operate each device
                  and read the value. Nothing moves in this stage.
                </p>
              </div>
            </div>
            <span className="field-count-chip">{STATIONS.reduce((n, s) => n + s.checks.length, 0) + 1} checks</span>
          </div>

          <div className="field-baseline" data-complete={session.completed[BASELINE_CHECK.id] === true}>
            <div>
              <p className="field-section-kicker">First · nothing pressed</p>
              <p className="field-baseline-title">
                {BASELINE_CHECK.label}
              </p>
              <p className="field-baseline-copy">
                If not, a STOP may be pressed or locked somewhere, or the chain through -W7 to +P2
                may be open.
              </p>
            </div>
            <CheckToggle
              checked={session.completed[BASELINE_CHECK.id] === true}
              label="Stage 0A baseline input"
              onChange={(checked) => updateCheck(BASELINE_CHECK.id, checked)}
            />
            <NotesField
              id={BASELINE_CHECK.id}
              label="Stage 0A baseline"
              onChange={(value) => updateNote(BASELINE_CHECK.id, value)}
              value={session.notes[BASELINE_CHECK.id] ?? ""}
            />
          </div>

          <div className="field-station-list">
            {STATIONS.map((station) => (
              <article className="field-station-card" key={station.number}>
                <header className="field-station-heading">
                  <span aria-hidden="true" className="field-station-number">
                    {station.number}
                  </span>
                  <div>
                    <h3 className="field-station-name">Station {Number(station.number)}</h3>
                    <p className="field-station-location">{station.location}</p>
                  </div>
                </header>

                {station.checks.map((check) => {
                  const isComplete = session.completed[check.id] === true;

                  return (
                    <div className="field-test-row" data-complete={isComplete} key={check.id}>
                      <div className="field-test-main">
                        <div className="field-test-title-line">
                          <span className="field-test-ref">{check.reference}</span>
                          <h4 className="field-test-title">{check.button}</h4>
                        </div>
                        <div className="field-test-details">
                          <div className="field-detail-block">
                            <span className="field-detail-label">Address</span>
                            <code className="field-code">{check.address}</code>
                          </div>
                          <div className="field-detail-block">
                            <span className="field-detail-label">Terminals (cable.core)</span>
                            <code className="field-code">{check.terminals}</code>
                          </div>
                          <div className="field-detail-block">
                            <span className="field-detail-label">Expect</span>
                            <span className="field-expected">{check.expected}</span>
                          </div>
                        </div>
                      </div>
                      <CheckToggle
                        checked={isComplete}
                        label={`Station ${Number(station.number)} ${check.button} ${check.reference}`}
                        onChange={(checked) => updateCheck(check.id, checked)}
                      />
                      <NotesField
                        id={check.id}
                        label={`Station ${Number(station.number)} ${check.button}`}
                        onChange={(value) => updateNote(check.id, value)}
                        value={session.notes[check.id] ?? ""}
                      />
                    </div>
                  );
                })}
              </article>
            ))}
          </div>
        </section>
        <FieldTestSupplement
          onCheck={updateCheck}
          onNote={updateNote}
          onProblemFixed={(index, fixed) => {
            setSession((current) => ({
              ...current,
              problems: current.problems.map((problem, problemIndex) =>
                problemIndex === index ? { ...problem, fixed } : problem,
              ),
            }));
          }}
          onProblemText={(index, field, value) => {
            setSession((current) => ({
              ...current,
              problems: current.problems.map((problem, problemIndex) =>
                problemIndex === index ? { ...problem, [field]: value } : problem,
              ),
            }));
          }}
          onRecord={(id, value) => {
            setSession((current) => ({
              ...current,
              records: { ...current.records, [id]: value },
            }));
          }}
          onSignOff={(id, field, value) => {
            setSession((current) => ({
              ...current,
              signOff: {
                ...current.signOff,
                [id]: { name: "", date: "", ...current.signOff[id], [field]: value },
              },
            }));
          }}
          session={session}
        />
        <footer className="field-footer-note field-page-footer">
          <span><strong>Generated by tools/gen_field_tests.py — do not edit.</strong></span>
          <span>Progress stays in this browser on this device.</span>
        </footer>
      </main>
    </div>
  );
}