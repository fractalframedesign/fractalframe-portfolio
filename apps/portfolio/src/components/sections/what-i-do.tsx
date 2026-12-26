"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import {
  CodeXml,
  Component,
  type LucideIcon,
  MessageSquareQuote,
  Pause,
  Play,
  UsersRound,
} from "lucide-react";
import {
  motion,
  MotionConfig,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

import {
  ACCENTS,
  CORNERS,
  type Demo,
  FINISHED,
  type Mode,
  MODES,
  paymentFor,
  SCRIPTS,
  SERVICES,
  settle,
} from "./what-i-do/demo";
import { Scene } from "./what-i-do/scenes";

/* Colours come from the .what-i-do tokens in globals.css. --primary is the
   accent picked in the Design systems part. */

const BEAT = 2200; // time between steps of a part's script
const REST = 3200; // time on the finished screen before the next part

/** tour = play every part once, once = play this part, off = the visitor is in charge */
type Playing = "tour" | "once" | "off";

/** Runs the scripts while the section is on screen and stops as soon as the visitor joins in */
function useDemo(inView: boolean) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("product");
  const [demo, setDemo] = useState<Demo>(FINISHED);
  const [beat, setBeat] = useState(-1);
  const [playing, setPlaying] = useState<Playing>("tour");

  const running = inView && !reduce && playing !== "off";
  const script = SCRIPTS[mode];
  const wait = beat === script.length - 1 ? REST : BEAT;

  const open = (next: Mode, how: Playing) => {
    setMode(next);
    setPlaying(how);
    setBeat(0);
    setDemo((d) => {
      const rested = settle(d);
      return reduce || how === "off"
        ? rested
        : { ...rested, ...SCRIPTS[next][0](rested) };
    });
  };

  const advance = useEffectEvent(() => {
    const step = script[beat + 1];
    if (step) {
      setDemo((d) => ({ ...d, ...step(d) }));
      setBeat(beat + 1);
      return;
    }
    const next = MODES[MODES.indexOf(mode) + 1];
    if (playing === "tour" && next) open(next, "tour");
    else if (playing === "tour") open("product", "off");
    else setPlaying("off");
  });
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => advance(), wait);
    return () => clearTimeout(id);
  }, [running, mode, beat, wait]);

  // a payment always ends, well or badly, depending on the connection
  useEffect(() => {
    if (demo.status !== "Sending") return;
    const { time, ends } = paymentFor(demo.check);
    const id = window.setTimeout(
      () => setDemo((d) => ({ ...d, status: ends })),
      time,
    );
    return () => clearTimeout(id);
  }, [demo.status, demo.check]);

  const progress = running ? (beat + 1) / script.length : 1;
  return {
    mode,
    demo,
    playing: playing !== "off",
    progress,
    wait: running ? wait / 1000 : 0.3,
    open,
    // only the visitor changes things this way, so the demo steps aside
    change: (next: Partial<Demo>) => {
      setPlaying("off");
      setDemo((d) => ({ ...d, ...next }));
    },
    stop: () => setPlaying("off"),
  };
}

/** The title starts as code characters and settles into words */
function Decode({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (reduce) return;
    const pool = "01<>/[]{}=+*#";
    let n = 0;
    const id = window.setInterval(() => {
      n += 0.5;
      setOut(
        text
          .split("")
          .map((c, i) =>
            c === " " || i < n
              ? c
              : pool[Math.floor(Math.random() * pool.length)],
          )
          .join(""),
      );
      if (n >= text.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, [text, reduce]);
  return (
    <h2 className="md:text-section text-3xl">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="relative block whitespace-nowrap">
        <span className="invisible">{text}</span>
        <span className="absolute inset-0">{out}</span>
      </span>
    </h2>
  );
}

const ICONS: Record<Mode, LucideIcon> = {
  product: MessageSquareQuote,
  systems: Component,
  leadership: UsersRound,
  frontend: CodeXml,
};

/** Each part opens close up on its first detail, then pulls back to show everything */
const CLOSE_UP = { opacity: 0, scale: 1.35 };
const PULLED_BACK = { opacity: 1, scale: 1 };

function MenuItem({
  mode,
  active,
  progress,
  wait,
}: {
  mode: Mode;
  active: boolean;
  progress: number;
  wait: number;
}) {
  const Icon = ICONS[mode];
  return (
    <TabsPrimitive.Trigger
      value={mode}
      className={cn(
        "focus-visible:ring-ring/50 relative flex min-h-11 cursor-pointer items-center gap-2.5 overflow-hidden rounded-lg px-3 py-2 text-left text-sm transition-colors outline-none focus-visible:ring-[3px] lg:min-h-10",
        active
          ? "bg-foreground/8 text-foreground"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      <Icon aria-hidden className="size-4 shrink-0" />
      {SERVICES[mode].title}
      {active && (
        <motion.span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-(--what-i-do-ink)"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress }}
          transition={{ duration: wait, ease: "linear" }}
        />
      )}
    </TabsPrimitive.Trigger>
  );
}

export const WhatIDo = ({ className }: { className?: string }) => {
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.4 });
  const { mode, demo, playing, progress, wait, open, change, stop } =
    useDemo(inView);
  const { body, page } = SERVICES[mode];
  const style = {
    "--primary": ACCENTS[demo.accent].hex,
    "--demo-radius": `${CORNERS[demo.corner]}px`,
  } as CSSProperties;
  const stopOnKey = (e: KeyboardEvent) => {
    if (e.key !== "Tab") stop();
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* On desktop the whole section fits one screen, below the fixed header */}
      <section
        className={cn(
          "what-i-do section-padding w-full lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:pt-17 lg:pb-2",
          className,
        )}
        style={style}
      >
        <div className="bigger-container w-full space-y-6">
          <div className="space-y-1">
            <Decode text="What I do" />
            <p className="text-muted-foreground text-base text-pretty">
              One project, seen through each part of my job.
            </p>
          </div>

          <Tabs
            ref={stage}
            orientation="vertical"
            value={mode}
            onValueChange={(next) => open(next as Mode, "once")}
            className="grid gap-4 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8"
          >
            <div className="space-y-4">
              <TabsPrimitive.List
                aria-label="What I do"
                className="grid grid-cols-2 gap-1 lg:grid-cols-1"
              >
                {MODES.map((key) => (
                  <MenuItem
                    key={key}
                    mode={key}
                    active={key === mode}
                    progress={progress}
                    wait={wait}
                  />
                ))}
              </TabsPrimitive.List>
              <p className="text-muted-foreground px-3 text-sm leading-5 text-pretty">
                {body}
              </p>
            </div>

            <TabsContent
              value={mode}
              className="border-foreground/10 bg-card focus-visible:ring-ring/50 flex h-165 min-w-0 flex-col overflow-hidden rounded-card border mask-b-from-95% md:mask-b-from-88% focus-visible:ring-[3px] md:h-150 lg:h-140"
            >
              <header className="border-foreground/8 flex h-12 shrink-0 items-center gap-2 border-b pr-1 pl-4 text-xs">
                <span className="text-muted-foreground max-md:hidden">
                  Send money
                </span>
                <span
                  aria-hidden
                  className="text-muted-foreground max-md:hidden"
                >
                  /
                </span>
                <h3 className="text-xs">{page}</h3>
                <Badge
                  variant="outline"
                  className="border-foreground/15 text-muted-foreground ml-auto"
                >
                  Sample project
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  tooltip={playing ? "Pause" : "Play"}
                  aria-label={playing ? "Pause the demo" : "Play the demo"}
                  onClick={() => (playing ? stop() : open(mode, "tour"))}
                  className="motion-reduce:hidden"
                >
                  {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
                </Button>
              </header>
              <motion.div
                key={mode}
                onPointerDownCapture={stop}
                onKeyDownCapture={stopOnKey}
                className="min-h-0 flex-1 origin-top-left"
                initial={CLOSE_UP}
                animate={PULLED_BACK}
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                  opacity: { duration: 0.3 },
                }}
              >
                <Scene mode={mode} demo={demo} onChange={change} />
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </MotionConfig>
  );
};
