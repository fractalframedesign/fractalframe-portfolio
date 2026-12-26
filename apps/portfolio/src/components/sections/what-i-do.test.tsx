// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { WhatIDo } from "./what-i-do";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

/** Tabs open on mouse down */
const openPart = (name: string) =>
  fireEvent.mouseDown(screen.getByRole("tab", { name: new RegExp(name) }));

describe("WhatIDo", () => {
  it("shows the title", () => {
    render(<WhatIDo />);

    expect(
      screen.getByRole("heading", { level: 2, name: "What I do" }),
    ).toBeTruthy();
  });

  it("shows the four parts in order", () => {
    render(<WhatIDo />);

    const tabs = screen.getAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      "Product design",
      "Design systems",
      "Design leadership",
      "Frontend engineering",
    ]);
  });

  it("each part has its one sentence", () => {
    render(<WhatIDo />);

    for (const [part, sentence] of [
      [
        "Product design",
        "I turn research into flows and screens people understand on first use.",
      ],
      [
        "Design systems",
        "I build the tokens and components that keep design and code in sync.",
      ],
      [
        "Design leadership",
        "I get every team pulling the same way, so good stuff ships faster.",
      ],
      [
        "Frontend engineering",
        "I build what I design, so the details survive to production.",
      ],
    ]) {
      openPart(part);
      expect(screen.getByText(sentence)).toBeTruthy();
    }
  });

  it("says the project is a sample", () => {
    render(<WhatIDo />);

    expect(screen.getByText("Sample project")).toBeTruthy();
  });

  it("has no tags", () => {
    render(<WhatIDo />);

    expect(screen.queryByText("Figma")).toBeNull();
    expect(screen.queryByText("TypeScript")).toBeNull();
  });

  it("picks one finding at a time", () => {
    render(<WhatIDo />);

    const finding = screen.getByRole("button", {
      name: "Sent is not the same as arrived",
    });
    expect(finding.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(finding);
    expect(finding.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1);
  });

  it("picking a theme recolours the section, and it stays in the other parts", () => {
    const { container } = render(<WhatIDo />);
    const section = container.querySelector("section")!;

    openPart("Design systems");
    fireEvent.click(screen.getByRole("radio", { name: /Plasma/ }));
    expect(section.style.getPropertyValue("--primary")).toBe("#a596c8");
    openPart("Frontend engineering");
    expect(section.style.getPropertyValue("--primary")).toBe("#a596c8");
  });

  it("leadership shows direction, a workshop and a sprint", () => {
    render(<WhatIDo />);

    openPart("Design leadership");
    expect(
      screen.getByText("Nobody should wonder where their money is."),
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("radio", { name: /Run a workshop/ }));
    expect(screen.getByText("6 votes")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Write" }));
    expect(screen.queryByText("6 votes")).toBeNull();

    fireEvent.click(screen.getByRole("radio", { name: /design sprint/ }));
    expect(screen.getByText("4 of 5 people knew the fee")).toBeTruthy();
    expect(
      screen.getByRole("radio", { name: "Fri" }).getAttribute("aria-checked"),
    ).toBe("true");
  });

  it("pressing a sprint day goes to it", () => {
    render(<WhatIDo />);

    openPart("Design leadership");
    fireEvent.click(screen.getByRole("radio", { name: /design sprint/ }));
    fireEvent.click(screen.getByText("Decide"));
    expect(
      screen.getByRole("radio", { name: "Wed" }).getAttribute("aria-checked"),
    ).toBe("true");
  });

  it("fails without a connection, then works when things go right", () => {
    vi.useFakeTimers();
    render(<WhatIDo />);

    openPart("Frontend engineering");
    fireEvent.click(screen.getByRole("radio", { name: /No connection/ }));
    act(() => vi.advanceTimersByTime(900));
    expect(screen.getByRole("status").textContent).toBe(
      "You're offline. No money was sent.",
    );
    expect(screen.getByRole("button", { name: "Try again" })).toBeTruthy();

    fireEvent.click(
      screen.getByRole("radio", { name: /Everything goes right/ }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Send ¥12,000" }));
    act(() => vi.advanceTimersByTime(1300));
    expect(screen.getByRole("button", { name: "Done" })).toBeTruthy();
  });

  it("the pause button pauses, and stays paused", () => {
    render(<WhatIDo />);

    const pause = screen.getByRole("button", { name: "Pause the demo" });
    fireEvent.pointerDown(pause);
    fireEvent.click(pause);
    expect(screen.getByRole("button", { name: "Play the demo" })).toBeTruthy();
  });

  it("plays every part once, then stops", () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(private onChange: IntersectionObserverCallback) {}
        observe(target: Element) {
          const entry = { target, isIntersecting: true, intersectionRatio: 1 };
          this.onChange(
            [entry as unknown as IntersectionObserverEntry],
            this as unknown as IntersectionObserver,
          );
        }
        unobserve() {}
        disconnect() {}
      },
    );
    render(<WhatIDo />);

    const openTab = () =>
      screen.getByRole("tab", { selected: true }).textContent;
    const changes = [`0 ${openTab()}`];
    for (let ms = 100; ms <= 60_000; ms += 100) {
      act(() => vi.advanceTimersByTime(100));
      const now = openTab();
      if (!changes.at(-1)!.endsWith(now!)) changes.push(`${ms} ${now}`);
    }

    expect(changes).toEqual([
      "0 Product design",
      "9800 Design systems",
      "19600 Design leadership",
      "33800 Frontend engineering",
      "43600 Product design",
    ]);
    expect(screen.getByRole("button", { name: "Play the demo" })).toBeTruthy();
    vi.unstubAllGlobals();
  });
});
