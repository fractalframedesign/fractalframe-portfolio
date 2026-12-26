"use client";

import { ArrowRight, Check as CheckIcon, LoaderCircle } from "lucide-react";
import { motion } from "motion/react";
import { type ReactNode, useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

import {
  ACCENTS,
  ACTIVITIES,
  type Activity,
  type Check,
  CHECKS,
  CODE,
  contrastOnBlack,
  type Corner,
  CORNERS,
  type Demo,
  FINDINGS,
  LAST_STEP,
  type Mode,
  PEOPLE,
  startCheck,
} from "./demo";
import { Direction, Sprint, Workshop } from "./leadership";

type SceneProps = { demo: Demo; onChange: (next: Partial<Demo>) => void };

const LINE = "border-foreground/8";
const LABEL = "text-muted-foreground text-xs";

type Option<T extends string> = {
  value: T;
  title: string;
  detail: string;
  colour?: string;
};

/** Choices with a line of detail for the picked one: a list, or a row to swipe on phones */
function Options<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option<T>[];
  value: T | null;
  onChange: (value: T) => void;
}) {
  const row = useRef<HTMLDivElement>(null);
  const picked = options.find((option) => option.value === value);

  // keeps the picked choice in sight on phones, moving only the row and never the page
  useEffect(() => {
    const item = row.current?.querySelector<HTMLElement>("[data-state=on]");
    if (item) row.current?.scrollTo?.({ left: item.offsetLeft - 16 });
  }, [value]);

  return (
    <div className="space-y-2">
      <ToggleGroup
        ref={row}
        type="single"
        orientation="vertical"
        aria-label={label}
        value={value ?? ""}
        onValueChange={(next) => next && onChange(next as T)}
        className="relative w-full items-stretch gap-1.5 max-md:-mx-4 max-md:w-auto max-md:[scrollbar-width:none] max-md:overflow-x-auto max-md:px-4 md:flex-col"
      >
        {options.map((option) => (
          <ToggleGroupItem
            key={option.value}
            value={option.value}
            className={cn(
              LINE,
              "hover:bg-foreground/5 hover:text-foreground data-[state=on]:bg-foreground/8 data-[state=on]:text-foreground h-auto min-h-11 flex-none flex-col items-start justify-center gap-1 rounded-lg border px-3 py-2 text-left text-xs first:rounded-l-lg last:rounded-r-lg md:min-h-10 md:whitespace-normal",
            )}
          >
            <span className="flex items-center gap-2 text-pretty">
              {option.colour && (
                <span
                  aria-hidden
                  className="size-3 rounded-full"
                  style={{ background: option.colour }}
                />
              )}
              {option.title}
            </span>
            {option === picked && (
              <motion.span
                className="text-muted-foreground leading-4.5 text-pretty max-md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {option.detail}
              </motion.span>
            )}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className="text-muted-foreground min-h-9 text-xs leading-4.5 text-pretty md:hidden">
        {picked?.detail}
      </p>
    </div>
  );
}

/* =================== Product design: the research board =================== */

const BOARD = "grid grid-cols-[1.25fr_1fr_1.15fr_1fr]";

function ResearchBoard({ demo, onChange }: SceneProps) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-200 space-y-2 p-4">
        <div className={cn(BOARD, LABEL, "px-1 pb-1")}>
          {[
            "What people said",
            "What it means",
            "What we changed",
            "What it cost us",
          ].map((heading) => (
            <h4 key={heading} className="px-3 text-xs">
              {heading}
            </h4>
          ))}
        </div>
        <ol className="space-y-2">
          {FINDINGS.map((finding, i) => {
            const on = demo.finding === i;
            return (
              <li
                key={finding.means}
                className={cn(
                  LINE,
                  BOARD,
                  "relative rounded-xl border p-1 text-xs leading-4.5 transition-[background-color,opacity] duration-300",
                  on ? "bg-foreground/6" : "opacity-75 hover:opacity-100",
                )}
              >
                <div className="space-y-2 p-3">
                  {finding.heard.map((quote) => (
                    <p
                      key={quote}
                      className="border-foreground/20 border-l-2 pl-2 text-pretty"
                    >
                      &ldquo;{quote}&rdquo;
                    </p>
                  ))}
                </div>
                <div className="space-y-2 p-3">
                  <Button
                    variant="ghost"
                    aria-pressed={on}
                    onClick={() => onChange({ finding: i })}
                    // the button covers the whole row, so a click anywhere picks it
                    className="h-auto justify-start p-0 text-left text-sm leading-5 whitespace-normal after:absolute after:inset-0 after:rounded-xl hover:bg-transparent focus-visible:ring-0 focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50 dark:hover:bg-transparent"
                  >
                    {finding.means}
                  </Button>
                  <div className="space-y-1.5">
                    <div aria-hidden className="flex gap-0.5">
                      {Array.from({ length: PEOPLE }, (_, person) => (
                        <motion.span
                          key={person}
                          className={cn(
                            "h-2.5 flex-1 rounded-[2px]",
                            person < finding.people
                              ? "bg-(--what-i-do-ink)"
                              : "bg-foreground/12",
                          )}
                          initial={false}
                          animate={{ scaleY: on ? 1 : 0.5 }}
                          transition={{ delay: on ? person * 0.02 : 0 }}
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground tabular-nums">
                      {finding.people} of {PEOPLE} people
                    </p>
                  </div>
                </div>
                <div className="space-y-2 p-3">
                  <p className="text-sm leading-5">{finding.changed}</p>
                  <p className="bg-card flex flex-wrap items-center gap-x-1.5 rounded-md px-2 py-1.5">
                    <s className="text-muted-foreground">{finding.before}</s>
                    <ArrowRight
                      aria-label="became"
                      className="text-muted-foreground size-3"
                    />
                    <span className="text-(--what-i-do-ink)">
                      {finding.after}
                    </span>
                  </p>
                </div>
                <p className="text-muted-foreground p-3 text-pretty">
                  {finding.cost}
                </p>
              </li>
            );
          })}
          <li
            className={cn(
              LINE,
              BOARD,
              "text-muted-foreground rounded-xl border border-dashed p-1 text-xs leading-4.5",
            )}
          >
            <p className="p-3">Can I split this with friends?</p>
            <p className="p-3">
              2 of {PEOPLE} people. Not enough to act on yet.
            </p>
          </li>
        </ol>
      </div>
    </div>
  );
}

/* =================== Design systems: the Button page =================== */

const VARIANTS = [
  {
    name: "Primary",
    rule: "One per screen",
    look: "bg-primary text-primary-foreground",
  },
  {
    name: "Secondary",
    rule: "A safe way out",
    look: "bg-foreground/10 text-foreground",
  },
  {
    name: "Quiet",
    rule: "Inside lists",
    look: "text-foreground underline underline-offset-4 decoration-foreground/30",
  },
  {
    name: "Danger",
    rule: "Can't be undone",
    look: "bg-destructive text-destructive-foreground dark:bg-destructive/60",
  },
];
const STATES = [
  { name: "Rest", look: "" },
  { name: "Hover", look: "brightness-110" },
  {
    name: "Focus",
    look: "ring-2 ring-foreground ring-offset-2 ring-offset-card",
  },
  { name: "Loading", look: "opacity-80" },
  { name: "Disabled", look: "opacity-35" },
];
const USED_IN = [
  { screen: "Send money", count: 3 },
  { screen: "Receipt", count: 2 },
  { screen: "Request", count: 4 },
  { screen: "Cards", count: 6 },
  { screen: "Settings", count: 9 },
];
const TOTAL = USED_IN.reduce((sum, { count }) => sum + count, 0);

function ButtonPage({ demo, onChange }: SceneProps) {
  const accent = ACCENTS[demo.accent];
  const contrast = contrastOnBlack(accent.hex);
  return (
    <div className="grid h-full grid-cols-1 max-md:content-start md:grid-cols-[13rem_minmax(0,1fr)]">
      <div
        className={cn(
          LINE,
          "space-y-3 p-4 max-md:border-b md:space-y-5 md:border-r",
        )}
      >
        <div className="space-y-2">
          <h4 className={LABEL}>Colour</h4>
          <Options
            label="Theme"
            options={ACCENTS.map(({ name, hex }) => ({
              value: name,
              title: name,
              detail: hex,
              colour: hex,
            }))}
            value={accent.name}
            onChange={(name) =>
              onChange({ accent: ACCENTS.findIndex((a) => a.name === name) })
            }
          />
        </div>
        <div className="space-y-2">
          <h4 className={LABEL}>Corners</h4>
          <ToggleGroup
            type="single"
            aria-label="Corners"
            value={demo.corner}
            onValueChange={(corner) =>
              corner && onChange({ corner: corner as Corner })
            }
            className="bg-foreground/5 w-full rounded-lg p-0.5"
          >
            {Object.keys(CORNERS).map((corner) => (
              <ToggleGroupItem
                key={corner}
                value={corner}
                className="data-[state=on]:bg-foreground/12 text-muted-foreground hover:text-foreground data-[state=on]:text-foreground rounded-md px-1 text-xs first:rounded-l-md last:rounded-r-md hover:bg-transparent"
              >
                {corner}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </div>

      <div className="min-w-0 space-y-5 p-4">
        <Table className="text-xs">
          <TableHeader>
            <TableRow className={cn(LINE, "hover:bg-transparent")}>
              <TableHead className="text-muted-foreground h-8 text-xs">
                Kind
              </TableHead>
              {STATES.map(({ name }) => (
                <TableHead
                  key={name}
                  className="text-muted-foreground h-8 text-xs"
                >
                  {name}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {VARIANTS.map((variant) => (
              <TableRow
                key={variant.name}
                className={cn(LINE, "hover:bg-transparent")}
              >
                <TableCell className="py-2.5 whitespace-nowrap">
                  <p>{variant.name}</p>
                  <p className="text-muted-foreground">{variant.rule}</p>
                </TableCell>
                {STATES.map((state) => (
                  <TableCell key={state.name} className="py-2.5">
                    <span
                      className={cn(
                        "inline-flex h-8 items-center gap-1.5 rounded-(--demo-radius) px-3 transition-[background-color,border-radius] duration-300",
                        variant.look,
                        state.look,
                      )}
                    >
                      {state.name === "Loading" && (
                        <LoaderCircle
                          aria-hidden
                          className="size-3 animate-spin"
                        />
                      )}
                      Send
                    </span>
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="grid gap-3 text-xs sm:grid-cols-2">
          <div className={cn(LINE, "space-y-3 rounded-xl border p-3")}>
            <h4 className="text-xs">
              One change, {TOTAL} buttons in {USED_IN.length} screens
            </h4>
            <ul className="space-y-1.5">
              {USED_IN.map(({ screen, count }, row) => (
                <li key={screen} className="flex items-center gap-3">
                  <span className="text-muted-foreground w-20">{screen}</span>
                  <span aria-hidden className="flex gap-1">
                    {Array.from({ length: count }, (_, i) => (
                      <motion.span
                        // remounts on every change, so the update visibly travels
                        key={`${demo.accent}-${demo.corner}-${i}`}
                        className="bg-primary h-3 w-5 rounded-[calc(var(--demo-radius)/3)]"
                        initial={{ opacity: 0.15 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 + row * 0.09 + i * 0.03 }}
                      />
                    ))}
                  </span>
                  <span className="text-muted-foreground ml-auto tabular-nums">
                    {count}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(LINE, "space-y-3 rounded-xl border p-3")}>
            <h4 className="text-xs">Checked before anyone can use it</h4>
            <ul className="text-muted-foreground space-y-1.5">
              {[
                `Text contrast ${contrast.toFixed(1)}:1, the minimum is 4.5:1`,
                "44px tall on phones",
                "Focus ring shows on every background",
                "Same names in Figma and in code",
              ].map((rule) => (
                <li key={rule} className="flex gap-2">
                  <CheckIcon
                    aria-hidden
                    className="mt-0.5 size-3 shrink-0 text-(--what-i-do-ink)"
                  />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =================== Design leadership: direction, workshops and sprints =================== */

function TeamPage({ demo, onChange }: SceneProps) {
  const { activity, step } = demo;
  const steps = { step, onStep: (next: number) => onChange({ step: next }) };
  return (
    <div className="grid h-full grid-cols-1 max-md:content-start md:grid-cols-[14rem_minmax(0,1fr)]">
      <div className={cn(LINE, "space-y-3 p-4 max-md:border-b md:border-r")}>
        <h4 className="text-sm">How I lead the team</h4>
        <Options
          label="How I lead"
          options={(Object.keys(ACTIVITIES) as Activity[]).map((value) => ({
            value,
            ...ACTIVITIES[value],
          }))}
          value={activity}
          onChange={(next) =>
            onChange({ activity: next, step: LAST_STEP[next] })
          }
        />
      </div>
      <div className="min-w-0 p-4">
        {activity === "direction" && <Direction />}
        {activity === "workshop" && <Workshop {...steps} />}
        {activity === "sprint" && <Sprint {...steps} />}
      </div>
    </div>
  );
}

/* =================== Frontend engineering: code and the real thing =================== */

const LONG_NAME = "Maria Alejandra Fernández de la Vega-Yamaguchi";

function Payment({ demo, onSend }: { demo: Demo; onSend: () => void }) {
  const { check, status } = demo;
  const large = check === "large";
  const message = {
    Ready: "",
    Sending: check === "slow" ? "Slow connection. Still sending." : "",
    Sent: "Arrived at 14:02.",
    Failed: "You're offline. No money was sent.",
  }[status];
  const label = {
    Ready: "Send ¥12,000",
    Sending: "Sending",
    Sent: "Done",
    Failed: "Try again",
  }[status];
  return (
    <div className="bg-card border-foreground/10 w-60 rounded-[calc(var(--demo-radius)+16px)] border p-4 shadow-(--shadow-lift) transition-[border-radius] duration-300">
      <p className={cn("text-muted-foreground", large ? "text-lg" : "text-xs")}>
        Send to
      </p>
      <p
        className={cn(
          "leading-snug break-words",
          large ? "text-2xl" : "text-base",
        )}
      >
        {check === "long" ? LONG_NAME : "Mika Sato"}
      </p>
      <p
        className={cn(
          "font-display mt-4 tracking-tight tabular-nums",
          large ? "text-5xl" : "text-4xl",
        )}
      >
        ¥12,000
      </p>
      <p
        className={cn(
          "mt-4 flex justify-between",
          large ? "text-xl" : "text-sm",
        )}
      >
        <span className="text-muted-foreground">Fee</span> Free
      </p>
      <p role="status" className="text-muted-foreground mt-3 h-4 text-xs">
        {message}
      </p>
      <Button
        size="lg"
        onClick={onSend}
        aria-disabled={status === "Sending"}
        className={cn(
          "mt-3 h-11 w-full rounded-(--demo-radius) active:scale-[0.98]",
          large && "h-14 text-xl",
        )}
      >
        {status === "Sending" && (
          <LoaderCircle aria-hidden className="animate-spin" />
        )}
        {status === "Sent" && <CheckIcon aria-hidden />}
        {label}
      </Button>
    </div>
  );
}

function CodeAndPreview({ demo, onChange }: SceneProps) {
  const { lines } = CHECKS[demo.check];
  const send = () => {
    if (demo.status === "Sending") return;
    onChange({ status: demo.status === "Sent" ? "Ready" : "Sending" });
  };
  return (
    <div className="grid h-full grid-cols-1 max-md:content-start md:grid-cols-[13rem_17rem_minmax(0,1fr)]">
      <div className={cn(LINE, "space-y-3 p-4 max-md:border-b md:border-r")}>
        <h4 className="text-sm">Try to break it</h4>
        <Options
          label="What goes wrong"
          options={(Object.keys(CHECKS) as Check[]).map((value) => ({
            value,
            title: CHECKS[value].title,
            detail: CHECKS[value].why,
          }))}
          value={demo.check}
          onChange={(check) => onChange(startCheck(check))}
        />
      </div>
      <div
        className={cn(
          LINE,
          "grid place-items-center py-5 max-md:border-b md:border-r",
        )}
      >
        <Payment demo={demo} onSend={send} />
      </div>
      <pre className="min-w-0 overflow-x-auto overflow-y-hidden py-4 font-mono text-xs leading-5.5">
        <code>
          {CODE.map((text, i) => {
            const on = lines.includes(i + 1);
            return (
              <span
                key={i}
                className={cn(
                  "flex w-max min-w-full border-l-2 pr-4 transition-colors duration-300",
                  on
                    ? "bg-foreground/8 text-foreground border-(--what-i-do-ink)"
                    : "text-muted-foreground border-transparent",
                )}
              >
                <span
                  aria-hidden
                  className="text-muted-foreground w-10 shrink-0 pr-4 text-right tabular-nums select-none"
                >
                  {i + 1}
                </span>
                {text || " "}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}

const SCENES: Record<Mode, (props: SceneProps) => ReactNode> = {
  product: ResearchBoard,
  systems: ButtonPage,
  leadership: TeamPage,
  frontend: CodeAndPreview,
};

export function Scene({ mode, ...props }: SceneProps & { mode: Mode }) {
  const Current = SCENES[mode];
  return <Current {...props} />;
}
