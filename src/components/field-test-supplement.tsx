import {
  OUTPUT_TESTS,
  REFERENCE_TABLES,
  RECORD_FIELDS,
  SIGN_OFF_STAGES,
  STAGE0A_SENSOR_STEPS,
  STAGE0B_AFTER_ID,
  STAGE0B_AFTER_TEXT,
  STAGE0B_INSTRUCTIONS,
  STAGE1_GROUPS,
  STAGE1_STARTING_POSITION,
  STAGE1_WATCH_TABLE,
  STAGE2_GROUPS,
  STAGE2_PREREQUISITE,
  type TestStep,
} from "@/lib/checklist-stage-data";
import type { ChecklistSession } from "@/lib/checklist-storage";

type SupplementProps = {
  session: ChecklistSession;
  onCheck: (id: string, checked: boolean) => void;
  onNote: (id: string, value: string) => void;
  onRecord: (id: string, value: string) => void;
  onProblemText: (index: number, field: "test" | "action" | "observation", value: string) => void;
  onProblemFixed: (index: number, checked: boolean) => void;
  onSignOff: (id: string, field: "name" | "date", value: string) => void;
};

function SectionHeading({
  headingId,
  number,
  kicker,
  title,
  description,
  count,
}: {
  headingId: string;
  number: string;
  kicker?: string;
  title: string;
  description?: string;
  count?: string;
}) {
  return (
    <div className="field-section-heading">
      <div className="field-section-heading-main">
        <span aria-hidden="true" className="field-section-number">
          {number}
        </span>
        <div>
          {kicker && <p className="field-section-kicker">{kicker}</p>}
          <h2 className="field-section-title" id={headingId}>{title}</h2>
          {description && <p className="field-section-description">{description}</p>}
        </div>
      </div>
      {count && <span className="field-count-chip">{count}</span>}
    </div>
  );
}

function CheckToggle({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="field-check-toggle">
      <input
        aria-label={`Mark ${label} OK`}
        checked={checked}
        id={id}
        onChange={(event) => onChange(event.currentTarget.checked)}
        type="checkbox"
      />
      <span>OK</span>
    </label>
  );
}

function NotesField({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (value: string) => void }) {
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

function StepRows({
  groupId,
  steps,
  session,
  onCheck,
  onNote,
}: {
  groupId: string;
  steps: readonly TestStep[];
  session: ChecklistSession;
  onCheck: SupplementProps["onCheck"];
  onNote: SupplementProps["onNote"];
}) {
  return steps.map((step, index) => {
    const isComplete = session.completed[step.id] === true;

    return (
      <article className="field-stage-step" data-complete={isComplete} key={step.id}>
        <div className="field-stage-step-main">
          <div className="field-stage-step-title">
            <span aria-hidden="true" className="field-item-number">
              {index + 1}
            </span>
            <h4>{step.title}</h4>
          </div>
          {step.action !== step.title && (
            <p className="field-step-detail"><strong>Do this:</strong> {step.action}</p>
          )}
          {step.expected && (
            <p className="field-step-detail"><strong>Expect:</strong> {step.expected}</p>
          )}
          {step.detail && <p className="field-step-warning">{step.detail}</p>}
        </div>
        <CheckToggle
          checked={isComplete}
          id={step.id}
          label={`${groupId} ${step.title}`}
          onChange={(checked) => onCheck(step.id, checked)}
        />
        <NotesField
          id={step.id}
          label={`${groupId} ${step.title}`}
          onChange={(value) => onNote(step.id, value)}
          value={session.notes[step.id] ?? ""}
        />
      </article>
    );
  });
}

export function FieldTestSupplement({
  session,
  onCheck,
  onNote,
  onRecord,
  onProblemText,
  onProblemFixed,
  onSignOff,
}: SupplementProps) {
  const stage1Count = STAGE1_GROUPS.reduce((count, group) => count + group.steps.length, 0);
  const stage2Count = STAGE2_GROUPS.reduce((count, group) => count + group.steps.length, 0);

  return (
    <>
      <section aria-labelledby="sensor-heading" className="field-section field-supplement-section">
        <SectionHeading
          count={`${STAGE0A_SENSOR_STEPS.length} checks`}
          description="With the CPU in STOP, read each direct module value ending in :P."
          headingId="sensor-heading"
          kicker="Inputs · CPU in STOP · continued"
          number="0A"
          title="Switches and sensors"
        />
        <div className="field-supplement-list">
          {STAGE0A_SENSOR_STEPS.map((step, index) => {
            const isComplete = session.completed[step.id] === true;

            return (
              <article className="field-stage-step" data-complete={isComplete} key={step.id}>
                <div className="field-stage-step-main">
                  <div className="field-stage-step-title">
                    <span aria-hidden="true" className="field-item-number">{index + 1}</span>
                    <h3>{step.title}</h3>
                  </div>
                  <p className="field-step-detail"><strong>Do this:</strong> {step.action}</p>
                  <div className="field-sensor-fields">
                    {step.fields?.map((field) => (
                      <div className="field-sensor-field" key={field.label}>
                        <span className="field-detail-label">{field.label}</span>
                        <span>{field.value}</span>
                      </div>
                    ))}
                  </div>
                  {step.detail && <p className="field-step-warning">{step.detail}</p>}
                </div>
                <CheckToggle
                  checked={isComplete}
                  id={step.id}
                  label={`Stage 0A sensor ${index + 1} ${step.title}`}
                  onChange={(checked) => onCheck(step.id, checked)}
                />
                <NotesField
                  id={step.id}
                  label={`Stage 0A sensor ${index + 1}`}
                  onChange={(value) => onNote(step.id, value)}
                  value={session.notes[step.id] ?? ""}
                />
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="stage-0b-heading" className="field-section field-supplement-section">
        <SectionHeading
          count={`${OUTPUT_TESTS.length * 2 + 1} checks`}
          description="Use the supplied force/peripheral-output method. Keep the two motor tests separate."
          headingId="stage-0b-heading"
          kicker="Outputs · CPU in STOP"
          number="0B"
          title="Stage 0B — Outputs"
        />
        <div className="field-stage-instructions">
          {STAGE0B_INSTRUCTIONS.map((instruction, index) => (
            <p key={instruction}><strong>{index === 0 ? "Method" : index === 1 ? "Pass 1" : "Pass 2"}:</strong> {instruction}</p>
          ))}
        </div>
        <div className="field-supplement-list">
          {OUTPUT_TESTS.map((output, index) => (
            <article className="field-output-card" key={output.id}>
              <div className="field-stage-step-title">
                <span aria-hidden="true" className="field-item-number">{index + 1}</span>
                <h3>{output.output}</h3>
              </div>
              <div className="field-output-details">
                <div><span className="field-detail-label">Address</span><code>{output.address}</code></div>
                <div><span className="field-detail-label">Wire / terminal</span><code>{output.wire}</code></div>
              </div>
              <div className="field-output-passes">
                <div className="field-output-pass">
                  <p><strong>Pass 1 · breakers OFF</strong><br />{output.pass1}</p>
                  <CheckToggle
                    checked={session.completed[output.pass1Id] === true}
                    id={output.pass1Id}
                    label={`Stage 0B ${output.output} Pass 1`}
                    onChange={(checked) => onCheck(output.pass1Id, checked)}
                  />
                </div>
                <div className="field-output-pass">
                  <p><strong>Pass 2 · short bumps</strong><br />{output.pass2}</p>
                  <CheckToggle
                    checked={session.completed[output.pass2Id] === true}
                    id={output.pass2Id}
                    label={`Stage 0B ${output.output} Pass 2`}
                    onChange={(checked) => onCheck(output.pass2Id, checked)}
                  />
                </div>
              </div>
              {"detail" in output && output.detail && (
                <p className="field-step-warning">{output.detail}</p>
              )}
              <NotesField
                id={`${output.id}-notes`}
                label={`Stage 0B ${output.output}`}
                onChange={(value) => onNote(`${output.id}-notes`, value)}
                value={session.notes[`${output.id}-notes`] ?? ""}
              />
            </article>
          ))}
        </div>
        <div className="field-stage-after" data-complete={session.completed[STAGE0B_AFTER_ID] === true}>
          <p>{STAGE0B_AFTER_TEXT}</p>
          <CheckToggle
            checked={session.completed[STAGE0B_AFTER_ID] === true}
            id={STAGE0B_AFTER_ID}
            label="Stage 0B afterwards"
            onChange={(checked) => onCheck(STAGE0B_AFTER_ID, checked)}
          />
        </div>
      </section>

      <section aria-labelledby="stage-1-heading" className="field-section field-supplement-section">
        <SectionHeading
          count={`${stage1Count} checks`}
          description="CPU in RUN; drive breakers stay OFF and motor breakers -Q88 / -Q89 ON. Work with no beam on the take-up arms."
          headingId="stage-1-heading"
          kicker="Logic · CPU in RUN · drives OFF"
          number="01"
          title="Stage 1 — Logic"
        />
        <p className="field-stage-warning field-stage-wide">
          A tension switch or SLOW will ask for the drives and end in FAULT 16#3101_8005 — that is correct without drives. Acknowledge a fault by setting "Machine_Data".CMD_FaultAck TRUE (Modify now).
        </p>
        <div className="field-watch-table">
          <h3>Watch table for Stage 1</h3>
          <ul>{STAGE1_WATCH_TABLE.map((item) => <li key={item}><code>{item}</code></li>)}</ul>
        </div>
        <p className="field-starting-position"><strong>Starting position for every test:</strong> {STAGE1_STARTING_POSITION}</p>
        {STAGE1_GROUPS.map((group) => (
          <article className="field-test-group" key={group.title}>
            <header><h3>{group.title}</h3>{group.description && <p>{group.description}</p>}</header>
            <div className="field-supplement-list">
              <StepRows groupId={group.title} onCheck={onCheck} onNote={onNote} session={session} steps={group.steps} />
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="stage-2-heading" className="field-section field-supplement-section">
        <SectionHeading
          count={`${stage2Count} checks`}
          description="These checks are for later, only after the drives are commissioned."
          headingId="stage-2-heading"
          kicker="With drives · later"
          number="02"
          title="Stage 2 — With drives"
        />
        <p className="field-stage-warning field-stage-wide">{STAGE2_PREREQUISITE}</p>
        {STAGE2_GROUPS.map((group) => (
          <article className="field-test-group" key={group.title}>
            <header><h3>{group.title}</h3>{group.description && <p>{group.description}</p>}</header>
            <div className="field-supplement-list">
              <StepRows groupId={group.title} onCheck={onCheck} onNote={onNote} session={session} steps={group.steps} />
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="records-heading" className="field-section field-supplement-section">
        <SectionHeading
          count={`${RECORD_FIELDS.length} values`}
          description="Measurements and unknowns only the machine can answer."
          headingId="records-heading"
          number="R"
          title="Record — machine values"
        />
        <div className="field-record-list">
          {RECORD_FIELDS.map((field) => (
            <label className="field-record-row" htmlFor={`record-${field.id}`} key={field.id}>
              <span className="field-record-question">{field.label}</span>
              <span className="field-record-source">{field.from || "Reference"}</span>
              <input
                className="field-input"
                id={`record-${field.id}`}
                onChange={(event) => onRecord(field.id, event.currentTarget.value)}
                placeholder={field.placeholder}
                value={session.records[field.id] ?? ""}
              />
            </label>
          ))}
        </div>
      </section>

      <section aria-labelledby="problems-heading" className="field-section field-supplement-section">
        <SectionHeading
          count="6 entries"
          description="Write down what failed and what was done; do not work around a mismatch."
          headingId="problems-heading"
          number="!"
          title="Problems found"
        />
        <div className="field-problem-list">
          {session.problems.map((problem, index) => (
            <article className="field-problem-row" key={index}>
              <span aria-label={`Problem ${index + 1}`} className="field-item-number field-problem-number">{index + 1}</span>
              <label>
                <span className="field-input-label">Test</span>
                <input className="field-input" onChange={(event) => onProblemText(index, "test", event.currentTarget.value)} value={problem.test} />
              </label>
              <label>
                <span className="field-input-label">What I did</span>
                <input className="field-input" onChange={(event) => onProblemText(index, "action", event.currentTarget.value)} value={problem.action} />
              </label>
              <label>
                <span className="field-input-label">What I saw</span>
                <input className="field-input" onChange={(event) => onProblemText(index, "observation", event.currentTarget.value)} value={problem.observation} />
              </label>
              <label className="field-problem-fixed">
                <input aria-label={`Problem ${index + 1} fixed`} checked={problem.fixed} onChange={(event) => onProblemFixed(index, event.currentTarget.checked)} type="checkbox" />
                <span>Fixed?</span>
              </label>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="signoff-heading" className="field-section field-supplement-section">
        <SectionHeading
          count={`${SIGN_OFF_STAGES.length} stages`}
          description="Record the person and date for each completed stage."
          headingId="signoff-heading"
          number="✓"
          title="Sign-off"
        />
        <div className="field-signoff-list">
          {SIGN_OFF_STAGES.map((stage) => {
            const signOff = session.signOff[stage.id];

            return (
              <article className="field-signoff-row" data-complete={session.completed[stage.id] === true} key={stage.id}>
                <strong>{stage.label}</strong>
                <CheckToggle
                  checked={session.completed[stage.id] === true}
                  id={stage.id}
                  label={`${stage.label} sign-off`}
                  onChange={(checked) => onCheck(stage.id, checked)}
                />
                <label>
                  <span className="field-input-label">Name</span>
                  <input className="field-input" onChange={(event) => onSignOff(stage.id, "name", event.currentTarget.value)} value={signOff?.name ?? ""} />
                </label>
                <label>
                  <span className="field-input-label">Date</span>
                  <input className="field-input" onChange={(event) => onSignOff(stage.id, "date", event.currentTarget.value)} type="date" value={signOff?.date ?? ""} />
                </label>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="references-heading" className="field-section field-supplement-section">
        <SectionHeading
          count={`${REFERENCE_TABLES.length} tables`}
          description="Read straight from the program's data-block comments, the same text the panel shows."
          headingId="references-heading"
          number="REF"
          title="Reference — what the numbers mean"
        />
        <div className="field-reference-list">
          {REFERENCE_TABLES.map((table) => (
            <details className="field-reference-table" key={table.title}>
              <summary>{table.title}<span>{table.rows.length} values</span></summary>
              <table>
                <thead><tr><th scope="col">Code</th><th scope="col">Meaning</th></tr></thead>
                <tbody>
                  {table.rows.map(([code, meaning]) => (
                    <tr key={code}><td><code>{code}</code></td><td>{meaning}</td></tr>
                  ))}
                </tbody>
              </table>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}