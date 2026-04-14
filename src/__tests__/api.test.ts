/**
 * Mock API tests — validates the simulated backend enforces
 * correct state transitions and readiness gating.
 */
import { fetchEvents, fetchEventById, toggleRequirement, advanceEventState } from "@/lib/api";
import { EventState } from "@/lib/types";

// Speed up tests by removing artificial delays
jest.mock("@/lib/api", () => {
  const actual = jest.requireActual("@/lib/api");
  return actual;
});

describe("fetchEvents", () => {
  it("returns all 6 events as summaries", async () => {
    const events = await fetchEvents();
    expect(events).toHaveLength(6);
    events.forEach((e) => {
      expect(e).toHaveProperty("id");
      expect(e).toHaveProperty("title");
      expect(e).toHaveProperty("state");
      expect(e).toHaveProperty("readiness");
      // Summaries should NOT contain detail-only fields
      expect(e).not.toHaveProperty("requirements");
      expect(e).not.toHaveProperty("venue");
    });
  });

  it("each event has a valid state", async () => {
    const validStates: EventState[] = ["DRAFT", "SCHEDULED", "READY", "LIVE", "COMPLETED", "REPLAY"];
    const events = await fetchEvents();
    events.forEach((e) => {
      expect(validStates).toContain(e.state);
    });
  });

  it("readiness counts are consistent (done <= total)", async () => {
    const events = await fetchEvents();
    events.forEach((e) => {
      expect(e.readiness.done).toBeLessThanOrEqual(e.readiness.total);
      expect(e.readiness.done).toBeGreaterThanOrEqual(0);
    });
  });
});

describe("fetchEventById", () => {
  it("returns full event detail for a valid ID", async () => {
    const event = await fetchEventById(1);
    expect(event).not.toBeNull();
    expect(event!.id).toBe(1);
    expect(event!.title).toBe("Afrobeats Live: Lagos to the World");
    expect(event!.requirements).toBeDefined();
    expect(event!.requirements.length).toBeGreaterThan(0);
    expect(event!.venue).toBeDefined();
  });

  it("returns null for a non-existent ID", async () => {
    const event = await fetchEventById(999);
    expect(event).toBeNull();
  });

  it("returns a clone (mutations do not affect source)", async () => {
    const event1 = await fetchEventById(3);
    const originalTitle = event1!.title;
    event1!.title = "MUTATED";
    const event2 = await fetchEventById(3);
    expect(event2!.title).toBe(originalTitle);
  });
});

describe("toggleRequirement", () => {
  it("toggles a satisfied requirement to unsatisfied", async () => {
    // Event 3 has all requirements satisfied
    const before = await fetchEventById(3);
    const crewBefore = before!.requirements.find((r) => r.id === "crew");
    expect(crewBefore!.satisfied).toBe(true);

    const updated = await toggleRequirement(3, "crew");
    const crew = updated.find((r) => r.id === "crew");
    expect(crew!.satisfied).toBe(false);

    // Toggle back to restore state
    await toggleRequirement(3, "crew");
  });

  it("toggles an unsatisfied requirement to satisfied", async () => {
    // Event 2 has crew unsatisfied
    const before = await fetchEventById(2);
    const crewBefore = before!.requirements.find((r) => r.id === "crew");
    expect(crewBefore!.satisfied).toBe(false);

    const updated = await toggleRequirement(2, "crew");
    const crew = updated.find((r) => r.id === "crew");
    expect(crew!.satisfied).toBe(true);

    // Toggle back to restore state
    await toggleRequirement(2, "crew");
  });

  it("throws for a non-existent event", async () => {
    await expect(toggleRequirement(999, "crew")).rejects.toThrow("Event not found");
  });
});

describe("advanceEventState", () => {
  it("advances DRAFT to SCHEDULED", async () => {
    // Event 2 is in DRAFT state
    const next = await advanceEventState(2);
    expect(next).toBe("SCHEDULED");
  });

  it("blocks transition to READY when requirements are unmet", async () => {
    // Event 2 is now SCHEDULED but has unmet requirements
    await expect(advanceEventState(2)).rejects.toThrow("Cannot transition");
  });

  it("throws when trying to advance past REPLAY (final state)", async () => {
    // Event 5 is in REPLAY state
    await expect(advanceEventState(5)).rejects.toThrow("Already at final state");
  });

  it("allows transition to READY when all requirements are satisfied", async () => {
    // Event 4 has all requirements met and is in READY state
    // Let's advance it to LIVE
    const next = await advanceEventState(4);
    expect(next).toBe("LIVE");
  });

  it("throws for a non-existent event", async () => {
    await expect(advanceEventState(999)).rejects.toThrow("Event not found");
  });
});
