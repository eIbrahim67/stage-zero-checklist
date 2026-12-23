import {
  OUTPUT_TESTS,
  SIGN_OFF_STAGES,
  STAGE0A_SENSOR_STEPS,
  STAGE0B_AFTER_ID,
  STAGE1_GROUPS,
  STAGE2_GROUPS,
} from "@/lib/checklist-stage-data";

type CheckDefinition = {
  id: string;
  label: string;
};

type InputCheck = {
  id: string;
  reference: string;
  button: string;
  address: string;
  terminals: string;
  expected: string;
};

type StationGroup = {
  number: string;
  location: string;
  checks: readonly InputCheck[];
};

export const PRE_START_CHECKS: readonly CheckDefinition[] = [
  {
    id: "prestart-1",
    label: "This program is in the CPU: the commit above, imported, compiled and downloaded",
  },
  {
    id: "prestart-2",
    label: "OB30 CyclicInterrupt cycle time is 10 ms (OB properties → Cyclic interrupt)",
  },
  {
    id: "prestart-3",
    label: "SlowCyclic is a Cyclic interrupt OB at 1000 ms — not a Program cycle OB",
  },
  {
    id: "prestart-4",
    label: "Laptop online with the CPU (192.168.0.1); no red DIAG LED on any module",
  },
  {
    id: "prestart-5",
    label: "Breakers: -Q20 -Q30 -Q40 OFF; -Q88 -Q89 OFF for now; 24 V and 110 V control ON",
  },
  {
    id: "prestart-6",
    label: "Compressed air ON",
  },
];

export const BASELINE_CHECK: CheckDefinition = {
  id: "stage-0a-baseline",
  label: "No buttons pressed: %I8.0:P is TRUE",
};

export const STATIONS: readonly StationGroup[] = [
  {
    number: "01",
    location: "winder, left front panel",
    checks: [
      {
        id: "station-1-stop",
        reference: "-S910",
        button: "STOP",
        address: "%I8.0:P",
        terminals: "+P1-X10.21 -W910.1, +P1-X10.22 -W910.2",
        expected: "FALSE while pressed, TRUE when released",
      },
      {
        id: "station-1-slow",
        reference: "-S911",
        button: "SLOW",
        address: "%I8.1:P",
        terminals: "+P1-X10.22 -W910.2, +P1-X10.23 -W910.3",
        expected: "TRUE while pressed, FALSE when released",
      },
      {
        id: "station-1-fast",
        reference: "-S914",
        button: "FAST",
        address: "%I8.4:P",
        terminals: "+P1-X10.22 -W910.2, +P1-X10.24 -W910.4",
        expected: "TRUE while pressed, FALSE when released",
      },
      {
        id: "station-1-heat",
        reference: "-S915",
        button: "HEAT",
        address: "%I8.5:P",
        terminals: "+P1-X10.22 -W910.2, +P1-X10.25 -W910.5",
        expected: "TRUE while pressed, FALSE when released",
      },
    ],
  },
  {
    number: "02",
    location: "winder, right front panel",
    checks: [
      {
        id: "station-2-stop",
        reference: "-S920",
        button: "STOP",
        address: "%I8.0:P",
        terminals: "+P1-X10.28 -W920.1, +P1-X10.29 -W920.2",
        expected: "FALSE while pressed, TRUE when released",
      },
      {
        id: "station-2-slow",
        reference: "-S921",
        button: "SLOW",
        address: "%I8.1:P",
        terminals: "+P1-X10.29 -W920.2, +P1-X10.30 -W920.3",
        expected: "TRUE while pressed, FALSE when released",
      },
      {
        id: "station-2-fast",
        reference: "-S924",
        button: "FAST",
        address: "%I8.4:P",
        terminals: "+P1-X10.29 -W920.2, +P1-X10.31 -W920.4",
        expected: "TRUE while pressed, FALSE when released",
      },
      {
        id: "station-2-heat",
        reference: "-S925",
        button: "HEAT",
        address: "%I8.5:P",
        terminals: "+P1-X10.29 -W920.2, +P1-X10.32 -W920.5",
        expected: "TRUE while pressed, FALSE when released",
      },
    ],
  },
  {
    number: "03",
    location: "on top of the winder",
    checks: [
      {
        id: "station-3-stop",
        reference: "-S930",
        button: "STOP",
        address: "%I8.0:P",
        terminals: "+P1-X10.38 -W930.1, +P1-X10.39 -W930.2",
        expected: "FALSE while pressed, TRUE when released",
      },
      {
        id: "station-3-slow",
        reference: "-S931",
        button: "SLOW",
        address: "%I8.1:P",
        terminals: "+P1-X10.39 -W930.2, +P1-X10.40 -W930.3",
        expected: "TRUE while pressed, FALSE when released",
      },
    ],
  },
  {
    number: "04",
    location: "near the cylinders",
    checks: [
      {
        id: "station-4-stop",
        reference: "-S940",
        button: "STOP",
        address: "%I8.0:P",
        terminals: "+P1-X10.42 -W940.1, +P1-X10.43 -W940.2",
        expected: "FALSE while pressed, TRUE when released",
      },
      {
        id: "station-4-slow",
        reference: "-S941",
        button: "SLOW",
        address: "%I8.1:P",
        terminals: "+P1-X10.43 -W940.2, +P1-X10.44 -W940.3",
        expected: "TRUE while pressed, FALSE when released",
      },
      {
        id: "station-4-heat",
        reference: "-S945",
        button: "HEAT",
        address: "%I8.5:P",
        terminals: "+P1-X10.43 -W940.2, +P1-X10.45 -W940.4",
        expected: "TRUE while pressed, FALSE when released",
      },
    ],
  },
  {
    number: "05",
    location: "near the cylinders",
    checks: [
      {
        id: "station-5-stop",
        reference: "-S950",
        button: "STOP",
        address: "%I8.0:P",
        terminals: "+P1-X10.47 -W950.1, +P1-X10.48 -W950.2",
        expected: "FALSE while pressed, TRUE when released",
      },
      {
        id: "station-5-slow",
        reference: "-S951",
        button: "SLOW",
        address: "%I8.1:P",
        terminals: "+P1-X10.48 -W950.2, +P1-X10.49 -W950.3",
        expected: "TRUE while pressed, FALSE when released",
      },
      {
        id: "station-5-heat",
        reference: "-S955",
        button: "HEAT",
        address: "%I8.5:P",
        terminals: "+P1-X10.48 -W950.2, +P1-X10.50 -W950.4",
        expected: "TRUE while pressed, FALSE when released",
      },
    ],
  },
  {
    number: "06",
    location: "near the cylinders",
    checks: [
      {
        id: "station-6-stop",
        reference: "-S960",
        button: "STOP",
        address: "%I8.0:P",
        terminals: "+P1-X10.52 -W960.1, +P1-X10.53 -W960.2",
        expected: "FALSE while pressed, TRUE when released",
      },
      {
        id: "station-6-slow",
        reference: "-S961",
        button: "SLOW",
        address: "%I8.1:P",
        terminals: "+P1-X10.53 -W960.2, +P1-X10.54 -W960.3",
        expected: "TRUE while pressed, FALSE when released",
      },
    ],
  },
  {
    number: "07",
    location: "supply stand",
    checks: [
      {
        id: "station-7-stop",
        reference: "-S970",
        button: "STOP",
        address: "%I8.0:P",
        terminals: "+P2-X10.11 -W970.1, +P2-X10.12 -W970.2",
        expected: "FALSE while pressed, TRUE when released",
      },
      {
        id: "station-7-slow",
        reference: "-S971",
        button: "SLOW",
        address: "%I8.1:P",
        terminals: "+P2-X10:12 -W970.2, +P2-X10:13 -W970.3",
        expected: "TRUE while pressed, FALSE when released",
      },
    ],
  },
  {
    number: "08",
    location: "supply stand",
    checks: [
      {
        id: "station-8-stop",
        reference: "-S980",
        button: "STOP",
        address: "%I8.0:P",
        terminals: "+P2-X10:15 -W980.1, +P2-X10:16 -W980.2",
        expected: "FALSE while pressed, TRUE when released",
      },
      {
        id: "station-8-slow",
        reference: "-S981",
        button: "SLOW",
        address: "%I8.1:P",
        terminals: "+P2-X10:16 -W980.2, +P2-X10:17 -W980.3",
        expected: "TRUE while pressed, FALSE when released",
      },
    ],
  },
  {
    number: "09",
    location: "supply stand",
    checks: [
      {
        id: "station-9-stop",
        reference: "-S990",
        button: "STOP",
        address: "%I8.0:P",
        terminals: "+P2-X10:19 -W990.1, +P2-X10:20 -W990.2",
        expected: "FALSE while pressed, TRUE when released",
      },
      {
        id: "station-9-slow",
        reference: "-S991",
        button: "SLOW",
        address: "%I8.1:P",
        terminals: "+P2-X10:20 -W990.2, +P2-X10:21 -W990.3",
        expected: "TRUE while pressed, FALSE when released",
      },
    ],
  },
];

export const CHECK_IDS = [
  ...PRE_START_CHECKS.map(({ id }) => id),
  BASELINE_CHECK.id,
  ...STATIONS.flatMap(({ checks }) => checks.map(({ id }) => id)),
  ...STAGE0A_SENSOR_STEPS.map(({ id }) => id),
  ...OUTPUT_TESTS.flatMap(({ pass1Id, pass2Id }) => [pass1Id, pass2Id]),
  STAGE0B_AFTER_ID,
  ...STAGE1_GROUPS.flatMap(({ steps }) => steps.map(({ id }) => id)),
  ...STAGE2_GROUPS.flatMap(({ steps }) => steps.map(({ id }) => id)),
  ...SIGN_OFF_STAGES.map(({ id }) => id),
];

