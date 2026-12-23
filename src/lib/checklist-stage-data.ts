export type TestStep = {
  id: string;
  title: string;
  action: string;
  expected?: string;
  fields?: readonly { label: string; value: string }[];
  detail?: string;
};

export type TestGroup = {
  title: string;
  description?: string;
  steps: readonly TestStep[];
};

export const STAGE0A_SENSOR_STEPS: readonly TestStep[] = [
  {
    id: "sensor-1-winder-tension-on",
    title: "-S926 winder tension · ON",
    action: "turn to ON",
    fields: [
      { label: "Address", value: "%I9.0:P (winderTensionOn)" },
      { label: "Wire / terminal", value: "wire 2060 +P1-X10:33" },
      { label: "At rest", value: "FALSE" },
      { label: "When operated", value: "TRUE" },
    ],
    detail: "Does it stay at ON, or spring back? Record on the last page.",
  },
  {
    id: "sensor-2-winder-tension-off",
    title: "-S926 winder tension · OFF",
    action: "turn to OFF",
    fields: [
      { label: "Address", value: "%I9.1:P (winderTensionOff)" },
      { label: "Wire / terminal", value: "wire 2061 +P1-X10:34" },
      { label: "At rest", value: "FALSE" },
      { label: "When operated", value: "TRUE" },
    ],
    detail: "Both ON and OFF TRUE together is a wiring fault.",
  },
  {
    id: "sensor-3-unwinder-tension-on",
    title: "+P2-S46 at the supply stand · TENSION",
    action: "turn to TENSION",
    fields: [
      { label: "Address", value: "%I9.2:P (unwinderTensionOn)" },
      { label: "Wire / terminal", value: "wire 2062 +P1-X10:61" },
      { label: "At rest", value: "-" },
      { label: "When operated", value: "TRUE" },
    ],
    detail: "Exactly one of these two is TRUE at any time.",
  },
  {
    id: "sensor-4-unwinder-brake-free",
    title: "+P2-S46 at the supply stand · BRAKE FREE",
    action: "turn to BRAKE FREE",
    fields: [
      { label: "Address", value: "%I9.3:P (unwinderBrakeFree)" },
      { label: "Wire / terminal", value: "wire 2063 +P1-X10:62" },
      { label: "At rest", value: "-" },
      { label: "When operated", value: "TRUE" },
    ],
  },
  {
    id: "sensor-5-beam-set-request",
    title: "-S919 SET, through end limit -B88",
    action: "switch to SET (beam NOT at its SET end); then press -B88 by hand",
    fields: [
      { label: "Address", value: "%I20.0:P (beamSetReq)" },
      { label: "Wire / terminal", value: "wire 2071 +P1-X10:81" },
      { label: "At rest", value: "FALSE" },
      { label: "When operated", value: "TRUE at SET, FALSE again while -B88 is pressed" },
    ],
    detail: "The limit is in series with the switch.",
  },
  {
    id: "sensor-6-beam-free-request",
    title: "-S919 FREE, through end limit -B98",
    action: "switch to FREE; then press -B98 by hand",
    fields: [
      { label: "Address", value: "%I20.1:P (beamFreeReq)" },
      { label: "Wire / terminal", value: "wire 2073 +P1-X10:83" },
      { label: "At rest", value: "FALSE" },
      { label: "When operated", value: "TRUE at FREE, FALSE again while -B98 is pressed" },
    ],
  },
  {
    id: "sensor-7-beam-lift-switch",
    title: "-S918 beam lift",
    action: "switch to RAISE",
    fields: [
      { label: "Address", value: "%I20.2:P (beamLiftSwitch)" },
      { label: "Wire / terminal", value: "wire 2074 +P1-X10:74" },
      { label: "At rest", value: "FALSE (LOWER)" },
      { label: "When operated", value: "TRUE" },
    ],
  },
  {
    id: "sensor-8-lift-up-limit",
    title: "-B80 lift up limit",
    action: "actuate it by hand (or raise the arms)",
    fields: [
      { label: "Address", value: "%I20.3:P (beamLiftAtTop)" },
      { label: "Wire / terminal", value: "wire 2075 +P1-X10:85" },
      { label: "At rest", value: "FALSE" },
      { label: "When operated", value: "TRUE" },
    ],
  },
  {
    id: "sensor-9-reed-widen",
    title: "-S916 reed WIDEN",
    action: "press and hold",
    fields: [
      { label: "Address", value: "%I20.4:P (reedWidenPB)" },
      { label: "Wire / terminal", value: "wire 2076 +P1-X10:75" },
      { label: "At rest", value: "FALSE" },
      { label: "When operated", value: "TRUE" },
    ],
  },
  {
    id: "sensor-10-reed-narrow",
    title: "-S917 reed NARROW",
    action: "press and hold",
    fields: [
      { label: "Address", value: "%I20.5:P (reedNarrowPB)" },
      { label: "Wire / terminal", value: "wire 2077 +P1-X10:76" },
      { label: "At rest", value: "FALSE" },
      { label: "When operated", value: "TRUE" },
    ],
  },
  {
    id: "sensor-11-catch-bar",
    title: "-B6 catch bar",
    action: "catch bar OFF the sheet, then nip the sheet",
    fields: [
      { label: "Address", value: "%I20.6:P (catchBarReleased)" },
      { label: "Wire / terminal", value: "wire 2006 +P1-X10:87" },
      { label: "Expected", value: "TRUE when released; FALSE when nipping" },
    ],
    detail:
      "V-12. If it reads FALSE with the bar released, STOP and report: the program would treat a released bar as set.",
  },
  {
    id: "sensor-12-safety-bar-pushed",
    title: "-B7 safety bar pushed (NC)",
    action: "push the safety bar down",
    fields: [
      { label: "Address", value: "%I20.7:P (safetyBarNotPushed)" },
      { label: "Wire / terminal", value: "wire 2007 +P1-X10:89" },
      { label: "At rest", value: "TRUE" },
      { label: "When operated", value: "FALSE" },
    ],
    detail: "Also unplug the sensor cable once: must read FALSE.",
  },
  {
    id: "sensor-13-safety-bar-raised",
    title: "-B8 safety bar raised (NC)",
    action: "raise the safety bar",
    fields: [
      { label: "Address", value: "%I21.0:P (safetyBarNotRaised)" },
      { label: "Wire / terminal", value: "wire 2008 +P1-X10:91" },
      { label: "At rest", value: "TRUE" },
      { label: "When operated", value: "FALSE" },
    ],
  },
  {
    id: "sensor-14-air-pressure",
    title: "-B10 air pressure switch",
    action: "air ON, then shut the air off",
    fields: [
      { label: "Address", value: "%I21.1:P (airPressureOK)" },
      { label: "Wire / terminal", value: "wire 2010 +P1-X10:93" },
      { label: "At rest", value: "TRUE with air" },
      { label: "When operated", value: "FALSE without air" },
    ],
  },
];

export const OUTPUT_TESTS = [
  {
    id: "output-1",
    output: "-K88 beam hold SET",
    address: "%Q13.0 (beamHoldSet)",
    wire: "wire 3088 —",
    pass1Id: "stage-0b-output-1-pass-1",
    pass1: "-K88 pulls in, -K98 stays out",
    pass2Id: "stage-0b-output-1-pass-2",
    pass2: "beam hold moves towards the SET end (-B88)",
    detail:
      "Wrong way? Two motor phases are swapped - the SET limit would never open. Fix before Stage 1.",
  },
  {
    id: "output-2",
    output: "-K98 beam hold FREE",
    address: "%Q13.1 (beamHoldFree)",
    wire: "wire 3098 —",
    pass1Id: "stage-0b-output-2-pass-1",
    pass1: "-K98 pulls in, -K88 stays out",
    pass2Id: "stage-0b-output-2-pass-2",
    pass2: "beam hold moves towards the FREE end (-B98)",
  },
  {
    id: "output-3",
    output: "-Y80 lift UP valve",
    address: "%Q13.2 (beamLiftUp)",
    wire: "wire 3080 +P1-X21:41",
    pass1Id: "stage-0b-output-3-pass-1",
    pass1: "-Y80 clicks / LED on",
    pass2Id: "stage-0b-output-3-pass-2",
    pass2: "arms rise; -B80 (%I20.3) TRUE at the top",
    detail:
      "Then RELEASE UP with the arms half up and watch: do they hold or sink? Record (C-13).",
  },
  {
    id: "output-4",
    output: "-Y90 lift DOWN valve",
    address: "%Q13.3 (beamLiftDown)",
    wire: "wire 3090 +P1-X21:45",
    pass1Id: "stage-0b-output-4-pass-1",
    pass1: "-Y90 clicks / LED on",
    pass2Id: "stage-0b-output-4-pass-2",
    pass2: "arms lower",
    detail: "Time a full stroke down - with and without a beam (C-13).",
  },
  {
    id: "output-5",
    output: "-K89 reed WIDEN",
    address: "%Q13.4 (reedWiden)",
    wire: "wire 3089 —",
    pass1Id: "stage-0b-output-5-pass-1",
    pass1: "-K89 pulls in, -K99 stays out",
    pass2Id: "stage-0b-output-5-pass-2",
    pass2: "comb opens",
  },
  {
    id: "output-6",
    output: "-K99 reed NARROW",
    address: "%Q13.5 (reedNarrow)",
    wire: "wire 3099 —",
    pass1Id: "stage-0b-output-6-pass-1",
    pass1: "-K99 pulls in, -K89 stays out",
    pass2Id: "stage-0b-output-6-pass-2",
    pass2: "comb closes",
  },
] as const;

export const STAGE0B_AFTER_ID = "stage-0b-afterwards";

export const STAGE0B_INSTRUCTIONS = [
  "CPU in STOP. In the watch table: Modify → Enable peripheral outputs, then set one %Q at a time TRUE and back FALSE. If it is greyed out, use a force table on the same address.",
  "Pass 1 — motor breakers OFF: -Q88 and -Q89 OFF. Only the contactors and valves should react. Check the partner of each pair stays out: the hold and reed contactors are interlocked in hardware.",
  "Pass 2 — motor breakers ON, short bumps: Beam hold at mid-travel first. One-second bumps. Somebody at the breakers. The end limits do NOT stop a forced output.",
];

export const STAGE0B_AFTER_TEXT =
  "Afterwards: every output FALSE, Enable peripheral outputs switched off, any force table cleared.";

export const STAGE1_WATCH_TABLE = [
  '"Machine_Data".MachineState',
  '"Machine_Data".FaultActive',
  '"Machine_Data".FaultCode',
  '"Machine_Data".LineBlockedReason',
  '"Machine_Data".REQ_StopReason_TakeUp',
  '"Machine_Data".FastBlockedReason',
  '"Machine_Data".REQ_Slow_TakeUp',
  '"Machine_Data".CMD_FaultAck',
  '"TakeUp_Data".SafetyBarTripped',
  '"TakeUp_Data".HandlingBlockedReason',
  '"TakeUp_Data".LiftUpCmd',
  '"TakeUp_Data".LiftDownCmd',
  '"TakeUp_Data".BeamHoldSetCmd',
  '"TakeUp_Data".BeamHoldFreeCmd',
  '"TakeUp_Data".ReedWidenCmd',
  '"TakeUp_Data".ReedNarrowCmd',
  '"TensionCtrl_Data".WI_TensionWanted',
  '"TensionCtrl_Data".UW_TensionWanted',
  '"TensionCtrl_Data".CycleOverrun',
  '"TensionCtrl_Data".CycleEventsLost',
  '"Temperature_Data".CycleTimeInvalid',
  '"Temperature_Data".PreheatActive',
  '"Machine_Log".EntryCount',
];

export const STAGE1_STARTING_POSITION =
  "Starting position for every test: nothing pressed, catch bar released, safety bar normal, lift switch at LOWER and arms down, -S919 in the middle, -S926 neither/OFF, +P2-S46 at BRAKE FREE, air ON, no fault active.";

export const STAGE1_GROUPS: readonly TestGroup[] = [
  {
    title: "1.1 Power-up",
    description: "The machine comes up stopped and refusing, and says why.",
    steps: [
      {
        id: "stage-1-1-power-up-state",
        title: "Switch the CPU to RUN from the starting position.",
        action: "Switch the CPU to RUN from the starting position.",
        expected:
          "MachineState 0. CycleTimeInvalid (temperature) FALSE. CycleOverrun FALSE and CycleEventsLost 0.",
      },
      {
        id: "stage-1-1-reasons",
        title: "Read the reasons.",
        action: "Read the reasons.",
        expected: "REQ_StopReason_TakeUp 3 (winder tension off) and LineBlockedReason 6.",
      },
    ],
  },
  {
    title: "1.2 Safety bar",
    description: "Pushed, it stops and latches; it resets only once back AND reset.",
    steps: [
      {
        id: "stage-1-2-trip-latch",
        title: "Push the safety bar down, then let it return.",
        action: "Push the safety bar down, then let it return.",
        expected: "SafetyBarTripped TRUE and it stays TRUE after the bar returns. LineBlockedReason 4.",
      },
      {
        id: "stage-1-2-reset",
        title: "Reset with the winder tension switch.",
        action: "Turn -S926 to OFF, then to ON.",
        expected: "SafetyBarTripped FALSE.",
        detail:
          "The same ON also switches the winder's tension on → drives asked for → FAULT (no drives). Acknowledge it.",
      },
      {
        id: "stage-1-2-raised-bar",
        title: "Raise the safety bar, then lower it.",
        action: "Raise the safety bar, then lower it.",
        expected:
          "While raised: REQ_Slow_TakeUp TRUE and FastBlockedReason 7; LineBlockedReason does not change. Back to normal afterwards.",
      },
    ],
  },
  {
    title: "1.3 Beam lift",
    description:
      "Raise needs the catch bar set; UP is held; DOWN is a timed pulse; a permission lapsing never drops the beam.",
    steps: [
      {
        id: "stage-1-3-catch-not-set",
        title: "Catch bar released. Lift switch to RAISE.",
        action: "With the catch bar released, move the lift switch to RAISE.",
        expected: "Nothing moves. HandlingBlockedReason 3 (catch bar not set).",
      },
      {
        id: "stage-1-3-nip-sheet",
        title: "Return the lift switch to LOWER and nip the sheet.",
        action: "Lift switch back to LOWER. Nip the sheet with the catch bar.",
        expected: "HandlingBlockedReason 0. REQ_StopReason_TakeUp 2.",
        detail:
          "Going back to LOWER always fires the 10 s DOWN pulse - harmless with the arms down.",
      },
      {
        id: "stage-1-3-raise",
        title: "Lift switch to RAISE.",
        action: "Lift switch to RAISE.",
        expected: "LiftUpCmd TRUE, arms rise, -B80 reached at the top, UP stays on.",
      },
      {
        id: "stage-1-3-release-catch",
        title: "Release the catch bar with the arms up.",
        action: "Release the catch bar with the arms up.",
        expected: "LiftUpCmd stays TRUE (beam not dropped). REQ_StopReason_TakeUp 5.",
      },
      {
        id: "stage-1-3-tension-with-arms-up",
        title: "Turn -S926 to ON (arms still up).",
        action: "Turn -S926 to ON with the arms still up.",
        expected:
          "Nothing starts: WI_TensionWanted stays FALSE, MachineState stays 0. Put -S926 back.",
      },
      {
        id: "stage-1-3-lower-timing",
        title: "Lift switch to LOWER. Time LiftDownCmd with a stopwatch.",
        action: "Lift switch to LOWER and time LiftDownCmd with a stopwatch.",
        expected:
          "UP off at once; DOWN on after about 0.5 s, for about 10 s, then off by itself.",
        detail: "Arms fully down? Record the time they really needed.",
      },
      {
        id: "stage-1-3-reverse-during-down",
        title: "Raise again, then reverse while DOWN is still on.",
        action:
          "Raise again, and switch to LOWER, then back to RAISE while DOWN is still on.",
        expected: "DOWN off at once, UP on about 0.5 s later. Never both TRUE.",
      },
    ],
  },
  {
    title: "1.4 Beam hold SET / FREE",
    description:
      "Needs the lift switch at RAISE; starts on a fresh press; stops at the end limit; reverses only through off.",
    steps: [
      {
        id: "stage-1-4-set-to-limit",
        title: "Catch bar set, lift switch at RAISE. -S919 to SET.",
        action: "Set the catch bar, set lift switch to RAISE, and turn -S919 to SET.",
        expected: "BeamHoldSetCmd TRUE, the motor runs towards SET and stops by itself at -B88.",
      },
      {
        id: "stage-1-4-free-to-limit",
        title: "-S919 to FREE.",
        action: "Turn -S919 to FREE.",
        expected: "BeamHoldFreeCmd TRUE about 0.5 s after SET went off; stops at -B98.",
      },
      {
        id: "stage-1-4-requires-fresh-turn",
        title: "Test a switch already at SET with the catch bar released.",
        action:
          "-S919 to the middle. Release the catch bar. -S919 to SET. Then set the catch bar again.",
        expected:
          "Nothing runs, not even when the catch bar comes back: a switch already at SET needs a fresh turn.",
      },
      {
        id: "stage-1-4-fresh-turn-runs",
        title: "-S919 to the middle and back to SET.",
        action: "-S919 to the middle and back to SET. Let it reach the end.",
        expected: "Now it runs. Let it reach the end.",
      },
      {
        id: "stage-1-4-lower-stops-hold",
        title: "Lift switch to LOWER while SET is running.",
        action: "Lift switch to LOWER while SET is running (try it mid-travel).",
        expected: "The hold motor stops at once.",
      },
    ],
  },
  {
    title: "1.5 Reed",
    description: "Hold to run, any time; both buttons = stop.",
    steps: [
      {
        id: "stage-1-5-widen",
        title: "Hold WIDEN, release.",
        action: "Hold WIDEN, release.",
        expected: "Runs only while held.",
      },
      {
        id: "stage-1-5-narrow",
        title: "Hold NARROW, release.",
        action: "Hold NARROW, release.",
        expected: "Runs only while held; reversing waits about 0.5 s.",
      },
      {
        id: "stage-1-5-both-buttons",
        title: "Hold WIDEN, press NARROW as well, then release NARROW.",
        action: "Hold WIDEN, then press NARROW as well. Release NARROW.",
        expected:
          "Both stop when both are pressed, and WIDEN does not restart until pressed again.",
      },
    ],
  },
  {
    title: "1.6 Tension switches and SLOW",
    description:
      "Without drives every one of these ends in FAULT 16#3101_8005 — that is the expected result.",
    steps: [
      {
        id: "stage-1-6-unwinder-tension",
        title: "+P2-S46 to TENSION.",
        action: "+P2-S46 to TENSION.",
        expected:
          "Drives asked for → FAULT; while faulted LineBlockedReason 14. Acknowledge: MachineState 0 and tension does not come back by itself.",
      },
      {
        id: "stage-1-6-both-tension-switches",
        title: "-S926 to ON as well, acknowledge the fault. Leave both switches at ON.",
        action: "-S926 to ON as well, acknowledge the fault, and leave both switches at ON.",
        expected:
          "LineBlockedReason 11 (no beam loaded) — or 0 if an unwinder beam has been entered.",
      },
      {
        id: "stage-1-6-slow-refused",
        title: "Press SLOW with LineBlockedReason not 0.",
        action: "Press SLOW with LineBlockedReason not 0.",
        expected: "Nothing happens and nothing happens later either: the press is forgotten.",
      },
      {
        id: "stage-1-6-stop-chain",
        title: "Open the STOP chain.",
        action: "Open the STOP chain (press any STOP). Release.",
        expected: "LineBlockedReason 10.",
      },
      {
        id: "stage-1-6-heat",
        title: "HEAT, with the line stopped.",
        action: "HEAT, with the line stopped.",
        expected: "PreheatActive TRUE within about a second.",
      },
    ],
  },
];

export const STAGE2_GROUPS: readonly TestGroup[] = [
  {
    title: "2.1 Start, Slow, Fast, stop",
    steps: [
      {
        id: "stage-2-1-start-slow",
        title: "Both tension switches to ON, then SLOW.",
        action: "Both tension switches to ON, then SLOW.",
        expected: "Tension comes on, line starts at about 5 m/min.",
      },
      {
        id: "stage-2-1-fast",
        title: "FAST.",
        action: "FAST.",
        expected: "Mode Fast (if allowed). Pressing FAST while stopped does nothing.",
      },
      {
        id: "stage-2-1-slow-from-fast",
        title: "SLOW while in Fast.",
        action: "SLOW while in Fast.",
        expected: "Back to Slow, line to 5 m/min.",
      },
      {
        id: "stage-2-1-stop",
        title: "STOP.",
        action: "STOP.",
        expected: "Line ramps down, machine ends in READY (state 2) with the sheet still under tension.",
      },
    ],
  },
  {
    title: "2.2 Letting go of tension",
    steps: [
      {
        id: "stage-2-2-release-stopped",
        title: "Line stopped: +P2-S46 to BRAKE FREE.",
        action: "Line stopped: +P2-S46 to BRAKE FREE.",
        expected: "Unwinder tension released.",
      },
      {
        id: "stage-2-2-release-running-unwinder",
        title: "Line running: +P2-S46 to BRAKE FREE.",
        action: "Line running: +P2-S46 to BRAKE FREE.",
        expected: "Line stops; unwinder tension released only once stopped.",
      },
      {
        id: "stage-2-2-release-running-winder",
        title: "Line running: -S926 to OFF.",
        action: "Line running: -S926 to OFF.",
        expected: "Winder tension released at once; line stops.",
      },
      {
        id: "stage-2-2-catch-bar",
        title: "Line running: nip the catch bar.",
        action: "Line running: nip the catch bar.",
        expected: "Line stops; winder tension off.",
      },
    ],
  },
  {
    title: "2.3 Standing-tension guard and OB30 load",
    steps: [
      {
        id: "stage-2-3-standing-travel",
        title: "Line stopped, tension on: record travel at rest.",
        action:
          "Record WI_TravelAtRest and UW_TravelAtRest when tension comes on after a stop, after a catch bar release, and after a beam change.",
        expected: "Each well below 5 m (CFG_RunawayTravel). Largest goes on the record page (C-14).",
      },
      {
        id: "stage-2-3-full-speed-ten-minutes",
        title: "Run at full production speed for 10 minutes.",
        action: "Run at full production speed for 10 minutes.",
        expected: "CycleEventsLost stays 0, CycleOverrun never TRUE (E-27).",
      },
      {
        id: "stage-2-3-motor-fans",
        title: "Motor fans of -M1 and -M3.",
        action: "Check the motor fans of -M1 and -M3.",
        expected: "Running whenever their drive is on.",
      },
    ],
  },
];

export const STAGE2_PREREQUISITE =
  "Only after the drives are commissioned (todo.md E-10: out of U/f, encoders, telegram checked) and the motor fans have a supply (C-3): a winder holding tension at standstill needs its fan running. A hard-wired emergency stop (folio 4) should exist before people stand at the beams with tension held.";

export const RECORD_FIELDS = [
  { id: "winder-tension-switch", label: "-S926 winder tension switch", from: "Stage 0A", placeholder: "stays at ON/OFF / springs back to the middle" },
  { id: "catch-bar-input", label: "-B6 catch bar input with the bar released (V-12)", from: "Stage 0A", placeholder: "TRUE / FALSE" },
  { id: "lift-valve-state", label: "Lift valve with both solenoids off, arms half up (C-13)", from: "Stage 0B", placeholder: "arms hold / arms sink" },
  { id: "lift-down-no-beam", label: "Lift: full stroke DOWN, no beam (C-13)", from: "Stage 0B", placeholder: "_____ s" },
  { id: "lift-down-with-beam", label: "Lift: full stroke DOWN, with beam (C-13)", from: "Stage 0B", placeholder: "_____ s" },
  { id: "beam-hold-travel", label: "Beam hold: travel time SET end to FREE end", from: "Stage 1.4", placeholder: "_____ s" },
  { id: "reverse-pause", label: "Was a 0.5 s reverse pause enough? (hold, reed)", from: "Stage 1", placeholder: "yes / no" },
  { id: "winder-travel-at-rest", label: "Largest winder travel at rest when tension comes on (C-14)", from: "Stage 2.3", placeholder: "_____ m" },
  { id: "unwinder-travel-at-rest", label: "Largest unwinder travel at rest when tension comes on (C-14)", from: "Stage 2.3", placeholder: "_____ m" },
  { id: "cycle-events-lost", label: "CycleEventsLost after 10 min at full speed (E-27)", from: "Stage 2.3", placeholder: "_____" },
  { id: "fault-codes-seen", label: "Fault codes seen (FaultCode)", from: "", placeholder: "" },
] as const;

export const SIGN_OFF_STAGES = [
  { id: "stage-0a-signoff", label: "Stage 0A inputs" },
  { id: "stage-0b-signoff", label: "Stage 0B outputs" },
  { id: "stage-1-signoff", label: "Stage 1 logic" },
  { id: "stage-2-signoff", label: "Stage 2 with drives" },
] as const;

export const REFERENCE_TABLES = [
  {
    title: "LineBlockedReason · why SLOW is refused",
    rows: [
      ["0", "Line permitted"],
      ["1", "Waiting for temperature"],
      ["2", "Beam data lost - change the unwinder beam"],
      ["3", "Cycle time unknown - configuration fault"],
      ["4", "Safety bar pushed - reset it"],
      ["5", "Catch bar set"],
      ["6", "Winder tension off"],
      ["7", "Unwinder brake free"],
      ["8", "Beam lift not lowered"],
      ["9", "Beam hold moving"],
      ["10", "STOP pressed"],
      ["11", "Unwinder at reserve - load a beam"],
      ["12", "Winder beam full - doff it"],
      ["13", "Beam change in progress"],
      ["14", "Fault - acknowledge it"],
      ["15", "CPU overloaded - OB30 losing time"],
    ],
  },
  {
    title: "FastBlockedReason · why FAST is refused",
    rows: [
      ["0", "Fast permitted"],
      ["1", "Zone not at temperature"],
      ["2", "Zone sensor failed"],
      ["3", "Machine fault"],
      ["4", "Temperature control not running - configuration fault"],
      ["5", "Beam change in progress"],
      ["6", "Line not running"],
      ["7", "Safety bar raised"],
    ],
  },
  {
    title: "MachineState",
    rows: [
      ["0", "Idle"],
      ["1", "Starting"],
      ["2", "Ready"],
      ["3", "Speed match"],
      ["4", "Running"],
      ["5", "Stopping"],
      ["6", "Fault"],
      ["7", "Fault reset"],
      ["8", "Beam change"],
    ],
  },
  {
    title: "StopReason · why it last stopped",
    rows: [
      ["0", "None"],
      ["1", "Operator"],
      ["2", "Winder beam reached its target"],
      ["3", "Unwinder down to the threading reserve"],
      ["4", "Fault"],
      ["5", "A scheduled position on the warp"],
      ["6", "Temperature out of control"],
      ["7", "A control at the take-up or supply stand"],
    ],
  },
  {
    title: "REQ_StopReason_TakeUp · LineBlockedReason = 3 + this",
    rows: [
      ["0", "none"],
      ["1", "safety bar pushed - reset it"],
      ["2", "catch bar set"],
      ["3", "winder tension off"],
      ["4", "unwinder brake free"],
      ["5", "beam lift not lowered"],
      ["6", "beam hold moving"],
    ],
  },
  {
    title: "FaultCode · high word names the block (low word 8005 = configuration)",
    rows: [
      ["16#0000", "No fault"],
      ["16#0004", "Limiter"],
      ["16#1001", "Read cycle time"],
      ["16#1106", "Ramp generator"],
      ["16#1107", "Ramp generator, rounded"],
      ["16#1108", "Tension PID"],
      ["16#1109", "Analogue input"],
      ["16#3101", "Drive interface"],
      ["16#3102", "Setpoint channel"],
      ["16#3103", "Friction measurement"],
      ["16#4101", "Taper"],
      ["16#4102", "Torque pre-control"],
      ["16#5101", "Diameter, division"],
      ["16#5102", "Diameter, addition"],
      ["16#5103", "Diameter, integral"],
      ["16#5104", "Winder"],
    ],
  },
  {
    title: "HandlingBlockedReason · why the beam may not be handled",
    rows: [
      ["0", "handling permitted"],
      ["1", "line running or starting"],
      ["2", "beam change in progress"],
      ["3", "catch bar not set"],
      ["4", "winder tension on"],
      ["5", "winder or line turning"],
    ],
  },
] as const;