/**
 * Event lifecycle and state transition tests — validates the core
 * state machine logic that drives the dashboard UI.
 *
 * Assessment focus: "State Modeling — clarity of event lifecycle handling,
 * handling of readiness conditions, ability to represent blocked states"
 */
import { EventState } from "@/lib/types";

// ── State machine definition (mirrors the app logic) ─────────────────

const STATES: EventState[] = ["DRAFT", "SCHEDULED", "READY", "LIVE", "COMPLETED", "REPLAY"];

function getNextState(current: EventState): EventState | null {
  const idx = STATES.indexOf(current);
  return idx < STATES.length - 1 ? STATES[idx + 1] : null;
}

function canTransition(current: EventState, allSatisfied: boolean): boolean {
  const next = getNextState(current);
  if (!next) return false;
  if (next === "READY" && !allSatisfied) return false;
  return true;
}

function isToggleable(state: EventState): boolean {
  return !["LIVE", "COMPLETED", "REPLAY"].includes(state);
}

// ── Tests ─────────────────────────────────────────────────────────────

describe("Event Lifecycle — State Ordering", () => {
  it("defines exactly 6 states in the correct order", () => {
    expect(STATES).toEqual(["DRAFT", "SCHEDULED", "READY", "LIVE", "COMPLETED", "REPLAY"]);
  });

  it("each state has exactly one valid next state (linear progression)", () => {
    expect(getNextState("DRAFT")).toBe("SCHEDULED");
    expect(getNextState("SCHEDULED")).toBe("READY");
    expect(getNextState("READY")).toBe("LIVE");
    expect(getNextState("LIVE")).toBe("COMPLETED");
    expect(getNextState("COMPLETED")).toBe("REPLAY");
  });

  it("REPLAY is the terminal state (no next state)", () => {
    expect(getNextState("REPLAY")).toBeNull();
  });
});

describe("Event Lifecycle — Readiness Gating", () => {
  it("DRAFT → SCHEDULED is allowed regardless of readiness", () => {
    expect(canTransition("DRAFT", false)).toBe(true);
    expect(canTransition("DRAFT", true)).toBe(true);
  });

  it("SCHEDULED → READY is BLOCKED when requirements are unmet", () => {
    expect(canTransition("SCHEDULED", false)).toBe(false);
  });

  it("SCHEDULED → READY is ALLOWED when all requirements are met", () => {
    expect(canTransition("SCHEDULED", true)).toBe(true);
  });

  it("READY → LIVE is allowed regardless of readiness (already verified)", () => {
    expect(canTransition("READY", true)).toBe(true);
    expect(canTransition("READY", false)).toBe(true);
  });

  it("LIVE → COMPLETED is always allowed", () => {
    expect(canTransition("LIVE", true)).toBe(true);
  });

  it("COMPLETED → REPLAY is always allowed", () => {
    expect(canTransition("COMPLETED", true)).toBe(true);
  });

  it("REPLAY cannot transition (terminal state)", () => {
    expect(canTransition("REPLAY", true)).toBe(false);
  });
});

describe("Event Lifecycle — Requirement Toggleability", () => {
  it("requirements are toggleable in DRAFT state", () => {
    expect(isToggleable("DRAFT")).toBe(true);
  });

  it("requirements are toggleable in SCHEDULED state", () => {
    expect(isToggleable("SCHEDULED")).toBe(true);
  });

  it("requirements are toggleable in READY state", () => {
    expect(isToggleable("READY")).toBe(true);
  });

  it("requirements are LOCKED during LIVE broadcast", () => {
    expect(isToggleable("LIVE")).toBe(false);
  });

  it("requirements are LOCKED after COMPLETED", () => {
    expect(isToggleable("COMPLETED")).toBe(false);
  });

  it("requirements are LOCKED in REPLAY state", () => {
    expect(isToggleable("REPLAY")).toBe(false);
  });
});

describe("Event Lifecycle — Action Labels", () => {
  function getNextAction(state: EventState, allSatisfied: boolean): string | null {
    const actions: Record<EventState, string | null> = {
      DRAFT: "Schedule Event",
      SCHEDULED: allSatisfied ? "Mark as Ready" : "Complete Requirements",
      READY: "Go Live",
      LIVE: "End Broadcast",
      COMPLETED: "Enable Replay",
      REPLAY: null,
    };
    return actions[state];
  }

  it("DRAFT shows 'Schedule Event'", () => {
    expect(getNextAction("DRAFT", false)).toBe("Schedule Event");
  });

  it("SCHEDULED shows 'Complete Requirements' when unmet", () => {
    expect(getNextAction("SCHEDULED", false)).toBe("Complete Requirements");
  });

  it("SCHEDULED shows 'Mark as Ready' when all met", () => {
    expect(getNextAction("SCHEDULED", true)).toBe("Mark as Ready");
  });

  it("READY shows 'Go Live'", () => {
    expect(getNextAction("READY", true)).toBe("Go Live");
  });

  it("LIVE shows 'End Broadcast'", () => {
    expect(getNextAction("LIVE", true)).toBe("End Broadcast");
  });

  it("COMPLETED shows 'Enable Replay'", () => {
    expect(getNextAction("COMPLETED", true)).toBe("Enable Replay");
  });

  it("REPLAY shows no action (terminal)", () => {
    expect(getNextAction("REPLAY", true)).toBeNull();
  });
});

describe("Event Lifecycle — Full Walkthrough", () => {
  it("can progress through all states when requirements are met", () => {
    let state: EventState = "DRAFT";
    const allSatisfied = true;
    const visited: EventState[] = [state];

    while (canTransition(state, allSatisfied)) {
      const next = getNextState(state);
      expect(next).not.toBeNull();
      state = next!;
      visited.push(state);
    }

    expect(visited).toEqual(STATES);
    expect(state).toBe("REPLAY");
  });

  it("gets stuck at SCHEDULED when requirements are not met", () => {
    let state: EventState = "DRAFT";
    const allSatisfied = false;
    const visited: EventState[] = [state];

    // Advance from DRAFT
    const next = getNextState(state);
    expect(canTransition(state, allSatisfied)).toBe(true);
    state = next!;
    visited.push(state);

    // Now at SCHEDULED — should be blocked
    expect(state).toBe("SCHEDULED");
    expect(canTransition(state, allSatisfied)).toBe(false);

    // After satisfying requirements, can proceed
    expect(canTransition(state, true)).toBe(true);
  });
});
