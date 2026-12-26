/* What the "What I do" section shows: one sample project, "Send money", seen in
   the four tools the work happens in. One state is shared by all four. */

export const MODES = ["product", "systems", "leadership", "frontend"] as const;
export type Mode = (typeof MODES)[number];

export const SERVICES: Record<
  Mode,
  { title: string; body: string; page: string }
> = {
  product: {
    title: "Product design",
    body: "I turn research into flows and screens people understand on first use.",
    page: "Research",
  },
  systems: {
    title: "Design systems",
    body: "I build the tokens and components that keep design and code in sync.",
    page: "Button",
  },
  leadership: {
    title: "Design leadership",
    body: "I get every team pulling the same way, so good stuff ships faster.",
    page: "Team",
  },
  frontend: {
    title: "Frontend engineering",
    body: "I build what I design, so the details survive to production.",
    page: "send-money.tsx",
  },
};

/* ---------- Product design: from what people said to what changed ---------- */

export const FINDINGS = [
  {
    heard: [
      "I stopped when it said charges may apply.",
      "I took a screenshot in case it cost more later.",
    ],
    people: 7,
    means: "A vague fee feels like a hidden fee",
    changed: "Show the fee before the button",
    before: "Charges may apply",
    after: "Fee: free",
    cost: "One more line on every payment, even for people who know it's free.",
  },
  {
    heard: [
      "Two people in my list have the same name.",
      "I sent ¥1 first, to check it was really her.",
    ],
    people: 5,
    means: "A name doesn't prove it's the right person",
    changed: "Show the last payment to them",
    before: "Account 0042 7719",
    after: "You paid Mika in May",
    cost: "Some privacy. Anyone looking at the phone can read it too.",
  },
  {
    heard: [
      "I called my sister to ask if it arrived.",
      "It said sent. Sent where?",
    ],
    people: 9,
    means: "Sent is not the same as arrived",
    changed: "Follow the money until it lands",
    before: "Sent",
    after: "Arrived at 14:02",
    cost: "One more notification, so we removed the marketing one.",
  },
];
export const PEOPLE = 12;

/* ---------- Design systems ---------- */

// Demo data: the visitor sees these values written out, so they are real hex codes
export const ACCENTS = [
  { name: "Ion", hex: "#7fb3c8" },
  { name: "Volt", hex: "#a3b88a" },
  { name: "Plasma", hex: "#a596c8" },
  { name: "Ember", hex: "#d29878" },
];

export const CORNERS = { Sharp: 2, Soft: 8, Round: 18 };
export type Corner = keyof typeof CORNERS;

/** WCAG contrast of black text on a colour */
export const contrastOnBlack = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05) / 0.05;
};

/* ---------- Design leadership: direction, workshops and sprints ---------- */

export const ACTIVITIES = {
  direction: {
    title: "Set the direction",
    detail:
      "One sentence everyone can repeat, and what we say no to because of it.",
  },
  workshop: {
    title: "Run a workshop",
    detail:
      "Everyone writes before anyone talks. The winning idea came from Support.",
  },
  sprint: {
    title: "Lead a design sprint",
    detail: "Five days, from one question to five people trying the answer.",
  },
};
export type Activity = keyof typeof ACTIVITIES;

export const DIRECTION = {
  goal: "Nobody should wonder where their money is.",
  rules: [
    {
      rule: "Clear before clever",
      yes: "Say free, in plain words",
      no: "A fee calculator",
    },
    {
      rule: "Show, then ask",
      yes: "Their name and last payment",
      no: "Are you sure? pop-ups",
    },
    {
      rule: "Stay until it lands",
      yes: "Arrived at 14:02",
      no: "Sent, and goodbye",
    },
  ],
};

export const WORKSHOP_STEPS = ["Write", "Sort", "Vote"] as const;

/** `loose` is where a note sits before sorting: left %, top %, tilt */
type Note = {
  text: string;
  from: string;
  votes: number;
  loose: [number, number, number];
};
export const THEMES: { theme: string; notes: Note[] }[] = [
  {
    theme: "Say it sooner",
    notes: [
      {
        text: "Fee beside the amount",
        from: "Design",
        votes: 4,
        loose: [36, 2, -3],
      },
      {
        text: "On the first screen",
        from: "Product",
        votes: 1,
        loose: [66, 36, 4],
      },
      {
        text: "Before they type",
        from: "Research",
        votes: 0,
        loose: [2, 66, 3],
      },
    ],
  },
  {
    theme: "Say it simply",
    notes: [
      { text: "Just write free", from: "Support", votes: 6, loose: [67, 4, 3] },
      {
        text: "No percent signs",
        from: "Design",
        votes: 2,
        loose: [3, 34, -4],
      },
      {
        text: "One price, one line",
        from: "Product",
        votes: 0,
        loose: [35, 69, -2],
      },
    ],
  },
  {
    theme: "Prove it",
    notes: [
      {
        text: "Fee on the receipt",
        from: "Engineering",
        votes: 3,
        loose: [1, 3, 2],
      },
      {
        text: "Compare with a bank",
        from: "Legal",
        votes: 0,
        loose: [34, 36, 3],
      },
      {
        text: "Refund if we're wrong",
        from: "Support",
        votes: 2,
        loose: [67, 68, -3],
      },
    ],
  },
];

export const SPRINT = [
  {
    day: "Mon",
    title: "Understand",
    outcome: "Why do people stop at the button?",
  },
  {
    day: "Tue",
    title: "Sketch",
    outcome: "Everyone draws, not just designers",
  },
  { day: "Wed", title: "Decide", outcome: "One idea. The others are parked" },
  {
    day: "Thu",
    title: "Prototype",
    outcome: "Real enough to tap, not to ship",
  },
  { day: "Fri", title: "Test", outcome: "4 of 5 people knew the fee" },
];

/** Opening an activity by hand shows it finished; its steps can then be replayed */
export const LAST_STEP: Record<Activity, number> = {
  direction: 0,
  workshop: WORKSHOP_STEPS.length - 1,
  sprint: SPRINT.length - 1,
};

/* ---------- Frontend engineering: try to break it ---------- */

export type Status = "Ready" | "Sending" | "Sent" | "Failed";

export const CODE = [
  "export function SendMoney({ id, to, amount }) {",
  "  const { status, send } = usePayment({",
  "    to,",
  "    amount,",
  "    // same key on every retry, so nobody pays twice",
  "    key: id,",
  "  });",
  "",
  "  return (",
  "    <Card>",
  '      <Name className="break-words">{to.name}</Name>',
  '      <Amount className="text-4xl">{amount}</Amount>',
  "      <Fee value={0} />",
  '      <p role="status">{message[status]}</p>',
  '      <Button busy={status === "sending"} onClick={send}>',
  "        {label[status]}",
  "      </Button>",
  "    </Card>",
  "  );",
  "}",
];

/** `lines` are the lines of CODE that handle each case, counted from 1 */
export const CHECKS = {
  normal: {
    title: "Everything goes right",
    why: "The easy case. Most demos stop here.",
    lines: [15],
  },
  long: {
    title: "A very long name",
    why: "The name wraps. Cutting it short could hide who gets the money.",
    lines: [11],
  },
  large: {
    title: "Larger text",
    why: "Sizes follow the phone's text setting, and the button stays in view.",
    lines: [12],
  },
  slow: {
    title: "A slow connection",
    why: "The button locks and says why, so nobody presses it twice.",
    lines: [14, 15],
  },
  offline: {
    title: "No connection",
    why: "It says the money hasn't moved, and trying again can't pay twice.",
    lines: [5, 6, 14],
  },
};
export type Check = keyof typeof CHECKS;

/** How a payment ends, and after how long, in each case */
export const paymentFor = (check: Check): { time: number; ends: Status } => {
  if (check === "offline") return { time: 900, ends: "Failed" };
  return { time: check === "slow" ? 4000 : 1300, ends: "Sent" };
};

/** Connection problems only show while paying, so picking one starts a payment */
export const startCheck = (check: Check): Partial<Demo> => ({
  check,
  status: check === "slow" || check === "offline" ? "Sending" : "Ready",
});

/* ---------- Shared state and the script each part plays ---------- */

export type Demo = {
  finding: number;
  accent: number;
  corner: Corner;
  activity: Activity;
  step: number;
  check: Check;
  status: Status;
};

export const FINISHED: Demo = {
  finding: 0,
  accent: 0,
  corner: "Soft",
  activity: "direction",
  step: 0,
  check: "normal",
  status: "Ready",
};

/** Leaving a part finishes its work, but the picked theme and corners stay. */
export const settle = (demo: Demo): Demo => ({
  ...FINISHED,
  accent: demo.accent,
  corner: demo.corner,
});

type Beat = (demo: Demo) => Partial<Demo>;

/** The systems script goes once around the themes and ends where it began. */
export const SCRIPTS: Record<Mode, Beat[]> = {
  product: FINDINGS.map((_, finding) => () => ({ finding })),
  systems: ACCENTS.map(() => ({ accent }) => ({
    accent: (accent + 1) % ACCENTS.length,
  })),
  leadership: [
    () => ({ activity: "direction", step: 0 }),
    () => ({ activity: "workshop", step: 0 }),
    () => ({ activity: "workshop", step: 2 }),
    () => ({ activity: "sprint", step: 0 }),
    () => ({ activity: "sprint", step: 2 }),
    () => ({ activity: "sprint", step: 4 }),
  ],
  frontend: [
    () => startCheck("normal"),
    () => startCheck("long"),
    () => startCheck("large"),
    () => startCheck("offline"),
  ],
};
