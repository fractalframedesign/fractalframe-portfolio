"use client";

import { ArrowRight, Check, X } from "lucide-react";
import { motion } from "motion/react";
import { type ReactNode, useEffect, useRef } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

import { DIRECTION, SPRINT, THEMES, WORKSHOP_STEPS } from "./demo";

/* The three things the Design leadership part shows: where the team is going,
   a workshop, and a design sprint. */

const SPRING = { type: "spring", bounce: 0, duration: 0.7 } as const;
const LINE = "border-foreground/8";
const LABEL = "text-muted-foreground text-xs";

type StepProps = { step: number; onStep: (step: number) => void };

function Steps({
  label,
  names,
  step,
  onStep,
}: StepProps & { label: string; names: readonly string[] }) {
  return (
    <ToggleGroup
      type="single"
      aria-label={label}
      value={names[step]}
      onValueChange={(name) => name && onStep(names.indexOf(name))}
      className="bg-foreground/5 w-full rounded-lg p-0.5"
    >
      {names.map((name) => (
        <ToggleGroupItem
          key={name}
          value={name}
          className="data-[state=on]:bg-foreground/12 text-muted-foreground hover:text-foreground data-[state=on]:text-foreground rounded-md px-1 text-xs first:rounded-l-md last:rounded-r-md hover:bg-transparent"
        >
          {name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

/* =================== Direction =================== */

export function Direction() {
  return (
    <div className="space-y-4 md:space-y-8 md:pt-2 lg:space-y-12 lg:pt-6">
      <div className="space-y-1 md:space-y-2">
        <h4 className={LABEL}>Where we&apos;re going</h4>
        <p className="font-display font-weight-display text-xl leading-snug tracking-tight text-balance md:text-4xl">
          {DIRECTION.goal}
        </p>
      </div>
      <ul className="grid gap-2 text-xs leading-4.5 md:grid-cols-3 md:gap-3">
        {DIRECTION.rules.map(({ rule, yes, no }, i) => (
          <motion.li
            key={rule}
            className={cn(
              LINE,
              "bg-foreground/4 space-y-1 rounded-xl border px-3 py-2 md:space-y-5 md:p-5 lg:py-7",
            )}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.12, duration: 0.4 }}
          >
            <p className="text-sm leading-5 lg:text-lg">{rule}</p>
            <p className="flex gap-2">
              <Check
                aria-label="We do"
                className="mt-0.5 size-3.5 shrink-0 text-(--what-i-do-ink)"
              />
              {yes}
            </p>
            <p className="text-muted-foreground flex gap-2">
              <X
                aria-label="We don't do"
                className="mt-0.5 size-3.5 shrink-0"
              />
              {no}
            </p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* =================== Workshop =================== */

const TOP_VOTES = Math.max(
  ...THEMES.flatMap(({ notes }) => notes.map(({ votes }) => votes)),
);

export function Workshop({ step, onStep }: StepProps) {
  const sorted = step > 0;
  const voted = step > 1;
  return (
    <div className="space-y-3">
      <Steps
        label="Workshop step"
        names={WORKSHOP_STEPS}
        step={step}
        onStep={onStep}
      />
      <div className="flex items-baseline justify-between gap-4 text-xs">
        <h4 className="text-sm">How might we make the fee clear?</h4>
        <span className="text-muted-foreground max-md:hidden">
          9 people, 6 roles, 45 minutes
        </span>
      </div>
      <div className="relative h-72 text-xs leading-4 md:h-88">
        {THEMES.map(({ theme, notes }, column) => (
          <section key={theme}>
            <motion.h5
              className="text-muted-foreground absolute top-0 truncate text-xs"
              style={{ left: `${column * 34}%`, width: "32%" }}
              initial={false}
              animate={{ opacity: sorted ? 1 : 0 }}
              aria-hidden={!sorted}
            >
              {theme}
            </motion.h5>
            <ul>
              {notes.map(({ text, from, votes, loose }, row) => {
                const winner = voted && votes === TOP_VOTES;
                const [x, y, rotate] = loose;
                return (
                  <motion.li
                    key={text}
                    className={cn(
                      "absolute flex h-[28%] w-[32%] flex-col justify-between rounded-md p-2 shadow-sm transition-colors duration-300 md:p-3",
                      winner
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent text-foreground",
                      voted && !winner && votes === 0 && "text-foreground/60",
                    )}
                    initial={false}
                    animate={
                      sorted
                        ? {
                            left: `${column * 34}%`,
                            top: `${9 + row * 31}%`,
                            rotate: 0,
                          }
                        : { left: `${x}%`, top: `${y}%`, rotate }
                    }
                    transition={{ ...SPRING, delay: (column + row) * 0.04 }}
                  >
                    <span className="text-pretty">{text}</span>
                    <span className="flex items-center justify-between gap-1">
                      <span
                        className={cn(
                          "max-md:hidden",
                          !winner && "text-muted-foreground",
                        )}
                      >
                        {from}
                      </span>
                      {voted && votes > 0 && (
                        <span className="flex gap-0.5">
                          <span className="sr-only">{votes} votes</span>
                          {Array.from({ length: votes }, (_, i) => (
                            <motion.span
                              key={i}
                              aria-hidden
                              className={cn(
                                "size-1.5 rounded-full md:size-2",
                                winner
                                  ? "bg-primary-foreground"
                                  : "bg-(--what-i-do-ink)",
                              )}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.2 + i * 0.08 }}
                            />
                          ))}
                        </span>
                      )}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

/* =================== Sprint =================== */

const FRAME = cn(LINE, "bg-card rounded-lg border");

const Bar = ({ className }: { className?: string }) => (
  <span className={cn("bg-foreground/15 block h-2 rounded-full", className)} />
);

const FeeLine = () => <Bar className="bg-primary w-2/3" />;

/** Three ideas for where the fee goes. Votes show once the team decides. */
const SKETCHES = [
  { from: "Design", place: "top", votes: 2 },
  { from: "Support", place: "middle", votes: 6 },
  { from: "Engineering", place: "bottom", votes: 1 },
];

function Sketches({ decided = false }: { decided?: boolean }) {
  return (
    <ul className="grid w-full grid-cols-3 gap-2 md:gap-3">
      {SKETCHES.map(({ from, place, votes }) => {
        const picked = decided && place === "middle";
        return (
          <li
            key={from}
            className={cn("space-y-2", decided && !picked && "opacity-50")}
          >
            <div
              className={cn(
                FRAME,
                "flex h-36 flex-col gap-2.5 p-2.5 md:p-3",
                picked && "border-(--what-i-do-ink)",
              )}
            >
              {place === "top" && <FeeLine />}
              <Bar className="w-1/2" />
              <Bar className="h-5 w-full rounded-md" />
              {place === "middle" && <FeeLine />}
              <span className="bg-foreground/15 mt-auto grid h-6 place-items-center rounded-md px-2">
                {place === "bottom" && <Bar className="bg-primary w-full" />}
              </span>
            </div>
            {decided ? (
              <p className="flex h-4.5 items-center gap-1">
                <span className="sr-only">
                  {from}, {votes} votes
                </span>
                {Array.from({ length: votes }, (_, i) => (
                  <span
                    key={i}
                    aria-hidden
                    className="size-1.5 rounded-full bg-(--what-i-do-ink) md:size-2"
                  />
                ))}
              </p>
            ) : (
              <p className="text-muted-foreground truncate">{from}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const TESTERS = [
  { name: "Rin", said: "It's free. Good.", knew: true },
  { name: "Tomo", said: "No fee, so I'd press it.", knew: true },
  { name: "Sara", said: "Oh, it costs nothing.", knew: true },
  { name: "Jun", said: "Free, it says so here.", knew: true },
  { name: "Emi", said: "Is there a fee?", knew: false },
];

/** What each day leaves on the wall, in the same order as SPRINT */
const ARTEFACTS: ReactNode[] = [
  <div key="mon" className="w-full space-y-4">
    <p className="text-lg leading-snug text-balance md:text-xl">
      &ldquo;I stopped when it said charges may apply.&rdquo;
    </p>
    <ul className="text-muted-foreground space-y-1.5">
      <li>&ldquo;What charges?&rdquo;</li>
      <li>&ldquo;I&apos;ll do it at the bank.&rdquo;</li>
      <li>&ldquo;I took a screenshot, in case.&rdquo;</li>
    </ul>
  </div>,
  <Sketches key="tue" />,
  <Sketches key="wed" decided />,
  <div
    key="thu"
    className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2 md:gap-3"
  >
    <div className={cn(FRAME, "flex h-40 flex-col p-3")}>
      <p className="text-muted-foreground">To Mika</p>
      <p className="font-display mt-2 text-lg leading-none tabular-nums md:text-2xl">
        ¥12,000
      </p>
      <p className="mt-2 text-(--what-i-do-ink)">Fee: free</p>
      <span className="bg-primary text-primary-foreground mt-auto grid h-8 place-items-center rounded-(--demo-radius)">
        Send
      </span>
    </div>
    <ArrowRight aria-hidden className="text-muted-foreground size-4" />
    <div
      className={cn(
        FRAME,
        "flex h-40 flex-col items-center justify-center gap-2 p-3 text-center",
      )}
    >
      <span className="bg-primary text-primary-foreground grid size-9 place-items-center rounded-full">
        <Check aria-hidden className="size-4" />
      </span>
      <p>Mika has it</p>
      <p className="text-muted-foreground">Arrived at 14:02</p>
    </div>
  </div>,
  <ul key="fri" className="w-full space-y-3">
    {TESTERS.map(({ name, said, knew }) => (
      <li key={name} className="flex items-center gap-3">
        <span className="w-9 shrink-0">{name}</span>
        <span className="text-muted-foreground min-w-0 flex-1 truncate">
          &ldquo;{said}&rdquo;
        </span>
        {knew ? (
          <Check
            aria-label="knew the fee"
            className="size-4 shrink-0 text-(--what-i-do-ink)"
          />
        ) : (
          <X
            aria-label="missed the fee"
            className="text-muted-foreground size-4 shrink-0"
          />
        )}
      </li>
    ))}
  </ul>,
];

const SETTLE = 150; // ms without movement before a swipe counts as finished

/** Where the row rests for each day. The last days stop at the end of the row. */
const restingPlaces = (row: HTMLElement) => {
  const end = row.scrollWidth - row.clientWidth;
  return Array.from(row.children, (day) =>
    Math.min((day as HTMLElement).offsetLeft, end),
  );
};

/** Wide days in a row. Picking a day scrolls to it, and swiping picks the day. */
export function Sprint({ step, onStep }: StepProps) {
  const row = useRef<HTMLOListElement>(null);
  const opened = useRef(false);
  const timer = useRef(0);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // the first time it is simply there; after that it glides
    const behavior = opened.current && !still ? "smooth" : "instant";
    opened.current = true;
    el.scrollTo?.({ left: restingPlaces(el)[step], behavior });
  }, [step]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const pickNearest = () => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const el = row.current;
      if (!el) return;
      const away = restingPlaces(el).map((x) => Math.abs(x - el.scrollLeft));
      const nearest = away.indexOf(Math.min(...away));
      if (nearest !== step) onStep(nearest);
    }, SETTLE);
  };

  return (
    <div className="space-y-3">
      <Steps
        label="Sprint day"
        names={SPRINT.map(({ day }) => day)}
        step={step}
        onStep={onStep}
      />
      <ol
        ref={row}
        onScroll={pickNearest}
        className={cn(
          "relative -mr-4 flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto overscroll-x-contain text-xs leading-4.5",
          step < SPRINT.length - 1 && "mask-r-from-85%",
        )}
      >
        {SPRINT.map(({ day, title, outcome }, i) => (
          <li
            key={day}
            aria-current={i === step ? "step" : undefined}
            // the next day peeks in, and pressing it goes there
            onClick={() => i !== step && onStep(i)}
            className={cn(
              "w-[88%] shrink-0 snap-start space-y-4 rounded-xl border p-4 transition-[opacity,background-color,border-color] duration-300 last:mr-4 md:w-90 lg:w-108 lg:p-5",
              i === step
                ? "border-(--what-i-do-ink) bg-foreground/6"
                : "border-foreground/8 cursor-pointer opacity-50 hover:opacity-80",
            )}
          >
            <div className="grid h-52 place-items-center lg:h-56">
              {ARTEFACTS[i]}
            </div>
            <div className="space-y-0.5">
              <p className="text-sm leading-6 lg:text-lg">{title}</p>
              <p className="text-muted-foreground text-pretty">{outcome}</p>
            </div>
          </li>
        ))}
      </ol>
      <p
        // Friday's result, so it waits until Friday
        aria-hidden={step < SPRINT.length - 1}
        className={cn(
          LINE,
          "rounded-xl border px-3 py-2.5 text-xs leading-4.5 transition-opacity duration-300 max-md:hidden",
          step < SPRINT.length - 1 && "opacity-0",
        )}
      >
        <span className="text-muted-foreground">On Monday </span>
        we build it. Emi looked for the fee under the button, so that&apos;s
        where it goes.
      </p>
    </div>
  );
}
