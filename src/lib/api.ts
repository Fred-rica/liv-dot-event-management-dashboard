import { EventSummary, EventDetail, EventState, Requirement } from "./types";

// ── Simulated latency ──────────────────────────────────────────────
function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}

// ── Seed data ──────────────────────────────────────────────────────
const REQUIREMENTS_DB: Record<number, Requirement[]> = {
  1: [
    { id: "crew", label: "Production Crew Assigned", description: "A crew must be assigned to manage the broadcast", satisfied: true, icon: "crew" },
    { id: "ingest", label: "Streaming Ingest Configured", description: "RTMP/SRT endpoint must be set up and tested", satisfied: false, icon: "stream" },
    { id: "pricing", label: "Ticket Pricing Configured", description: "At least one ticket tier must be created", satisfied: true, icon: "ticket" },
    { id: "thumbnail", label: "Event Thumbnail Uploaded", description: "Cover image for the event listing", satisfied: false, icon: "image" },
    { id: "schedule", label: "Schedule Confirmed", description: "Date and time must be locked in", satisfied: true, icon: "calendar" },
  ],
  2: [
    { id: "crew", label: "Production Crew Assigned", description: "A crew must be assigned to manage the broadcast", satisfied: false, icon: "crew" },
    { id: "ingest", label: "Streaming Ingest Configured", description: "RTMP/SRT endpoint must be set up and tested", satisfied: false, icon: "stream" },
    { id: "pricing", label: "Ticket Pricing Configured", description: "At least one ticket tier must be created", satisfied: false, icon: "ticket" },
    { id: "thumbnail", label: "Event Thumbnail Uploaded", description: "Cover image for the event listing", satisfied: false, icon: "image" },
    { id: "schedule", label: "Schedule Confirmed", description: "Date and time must be locked in", satisfied: true, icon: "calendar" },
  ],
  3: [
    { id: "crew", label: "Production Crew Assigned", description: "A crew must be assigned to manage the broadcast", satisfied: true, icon: "crew" },
    { id: "ingest", label: "Streaming Ingest Configured", description: "RTMP/SRT endpoint must be set up and tested", satisfied: true, icon: "stream" },
    { id: "pricing", label: "Ticket Pricing Configured", description: "At least one ticket tier must be created", satisfied: true, icon: "ticket" },
    { id: "thumbnail", label: "Event Thumbnail Uploaded", description: "Cover image for the event listing", satisfied: true, icon: "image" },
    { id: "schedule", label: "Schedule Confirmed", description: "Date and time must be locked in", satisfied: true, icon: "calendar" },
  ],
  4: [
    { id: "crew", label: "Production Crew Assigned", description: "A crew must be assigned to manage the broadcast", satisfied: true, icon: "crew" },
    { id: "ingest", label: "Streaming Ingest Configured", description: "RTMP/SRT endpoint must be set up and tested", satisfied: true, icon: "stream" },
    { id: "pricing", label: "Ticket Pricing Configured", description: "At least one ticket tier must be created", satisfied: true, icon: "ticket" },
    { id: "thumbnail", label: "Event Thumbnail Uploaded", description: "Cover image for the event listing", satisfied: true, icon: "image" },
    { id: "schedule", label: "Schedule Confirmed", description: "Date and time must be locked in", satisfied: true, icon: "calendar" },
  ],
  5: [
    { id: "crew", label: "Production Crew Assigned", description: "A crew must be assigned to manage the broadcast", satisfied: true, icon: "crew" },
    { id: "ingest", label: "Streaming Ingest Configured", description: "RTMP/SRT endpoint must be set up and tested", satisfied: true, icon: "stream" },
    { id: "pricing", label: "Ticket Pricing Configured", description: "At least one ticket tier must be created", satisfied: true, icon: "ticket" },
    { id: "thumbnail", label: "Event Thumbnail Uploaded", description: "Cover image for the event listing", satisfied: true, icon: "image" },
    { id: "schedule", label: "Schedule Confirmed", description: "Date and time must be locked in", satisfied: true, icon: "calendar" },
  ],
  6: [
    { id: "crew", label: "Production Crew Assigned", description: "A crew must be assigned to manage the broadcast", satisfied: true, icon: "crew" },
    { id: "ingest", label: "Streaming Ingest Configured", description: "RTMP/SRT endpoint must be set up and tested", satisfied: true, icon: "stream" },
    { id: "pricing", label: "Ticket Pricing Configured", description: "At least one ticket tier must be created", satisfied: true, icon: "ticket" },
    { id: "thumbnail", label: "Event Thumbnail Uploaded", description: "Cover image for the event listing", satisfied: false, icon: "image" },
    { id: "schedule", label: "Schedule Confirmed", description: "Date and time must be locked in", satisfied: true, icon: "calendar" },
  ],
};

const EVENTS_DB: EventDetail[] = [
  {
    id: 1, title: "Afrobeats Live: Lagos to the World", host: "Ayo Productions",
    date: "Apr 26, 2026", time: "20:00 WAT", state: "SCHEDULED",
    ticketsSold: 1847, ticketCapacity: 5000, revenue: "₦14.8M",
    thumbnail: null, color: "#5055d0", readiness: { total: 5, done: 3 },
    venue: "Virtual — LIV DOT Studio", ticketPrice: 8000, viewers: 0, peakViewers: 0, duration: "0:00:00",
    requirements: REQUIREMENTS_DB[1],
  },
  {
    id: 2, title: "Tech Founders Fireside Chat", host: "Ayo Productions",
    date: "May 3, 2026", time: "18:00 WAT", state: "DRAFT",
    ticketsSold: 0, ticketCapacity: 2000, revenue: "₦0",
    thumbnail: null, color: "#6e6e78", readiness: { total: 5, done: 1 },
    venue: "Virtual — LIV DOT Studio", ticketPrice: 0, viewers: 0, peakViewers: 0, duration: "0:00:00",
    requirements: REQUIREMENTS_DB[2],
  },
  {
    id: 3, title: "Amapiano Sunset Session", host: "Ayo Productions",
    date: "Apr 12, 2026", time: "17:00 WAT", state: "COMPLETED",
    ticketsSold: 3200, ticketCapacity: 3500, revenue: "₦22.4M",
    thumbnail: null, color: "#52525b", readiness: { total: 5, done: 5 },
    venue: "Virtual — LIV DOT Studio", ticketPrice: 7000, viewers: 0, peakViewers: 2890, duration: "2:34:12",
    requirements: REQUIREMENTS_DB[3],
  },
  {
    id: 4, title: "Poetry After Dark: Spoken Word", host: "Ayo Productions",
    date: "Apr 19, 2026", time: "21:00 WAT", state: "READY",
    ticketsSold: 890, ticketCapacity: 1500, revenue: "₦5.3M",
    thumbnail: null, color: "#059669", readiness: { total: 5, done: 5 },
    venue: "Virtual — LIV DOT Studio", ticketPrice: 6000, viewers: 0, peakViewers: 0, duration: "0:00:00",
    requirements: REQUIREMENTS_DB[4],
  },
  {
    id: 5, title: "Nollywood Premiere: Glass House", host: "Ayo Productions",
    date: "Apr 10, 2026", time: "20:00 WAT", state: "REPLAY",
    ticketsSold: 4100, ticketCapacity: 5000, revenue: "₦32.8M",
    thumbnail: null, color: "#9333ea", readiness: { total: 5, done: 5 },
    venue: "Virtual — LIV DOT Studio", ticketPrice: 8000, viewers: 0, peakViewers: 3740, duration: "1:48:30",
    requirements: REQUIREMENTS_DB[5],
  },
  {
    id: 6, title: "DJ Spinall Live from Lekki", host: "Ayo Productions",
    date: "May 10, 2026", time: "22:00 WAT", state: "SCHEDULED",
    ticketsSold: 2340, ticketCapacity: 8000, revenue: "₦18.7M",
    thumbnail: null, color: "#5055d0", readiness: { total: 5, done: 4 },
    venue: "Virtual — LIV DOT Studio", ticketPrice: 8000, viewers: 0, peakViewers: 0, duration: "0:00:00",
    requirements: REQUIREMENTS_DB[6],
  },
];

// ── Public API ─────────────────────────────────────────────────────

/** Fetch all events (summary view). */
export async function fetchEvents(): Promise<EventSummary[]> {
  await delay(600);
  return EVENTS_DB.map(({ requirements, venue, ticketPrice, viewers, peakViewers, duration, ...summary }) => summary);
}

/** Fetch a single event with full detail. */
export async function fetchEventById(id: number): Promise<EventDetail | null> {
  await delay(400);
  const event = EVENTS_DB.find((e) => e.id === id);
  return event ? structuredClone(event) : null;
}

/** Toggle a readiness requirement for an event (simulates PATCH). */
export async function toggleRequirement(eventId: number, requirementId: string): Promise<Requirement[]> {
  await delay(300);
  const reqs = REQUIREMENTS_DB[eventId];
  if (!reqs) throw new Error("Event not found");
  const req = reqs.find((r) => r.id === requirementId);
  if (req) req.satisfied = !req.satisfied;
  // Update summary readiness count
  const ev = EVENTS_DB.find((e) => e.id === eventId);
  if (ev) {
    ev.readiness.done = reqs.filter((r) => r.satisfied).length;
  }
  return structuredClone(reqs);
}

/** Advance event to next state (simulates POST). */
export async function advanceEventState(eventId: number): Promise<EventState> {
  await delay(500);
  const ev = EVENTS_DB.find((e) => e.id === eventId);
  if (!ev) throw new Error("Event not found");

  const order: EventState[] = ["DRAFT", "SCHEDULED", "READY", "LIVE", "COMPLETED", "REPLAY"];
  const idx = order.indexOf(ev.state);
  if (idx >= order.length - 1) throw new Error("Already at final state");

  const next = order[idx + 1];

  // Gate: READY requires all requirements satisfied
  if (next === "READY") {
    const reqs = REQUIREMENTS_DB[eventId];
    const unmet = reqs?.filter((r) => !r.satisfied) ?? [];
    if (unmet.length > 0) {
      throw new Error(`Cannot transition: ${unmet.map((r) => r.label).join(", ")} not satisfied`);
    }
  }

  ev.state = next;
  return next;
}
