export type EventState = "DRAFT" | "SCHEDULED" | "READY" | "LIVE" | "COMPLETED" | "REPLAY";

export interface EventSummary {
  id: number;
  title: string;
  host: string;
  date: string;
  time: string;
  state: EventState;
  ticketsSold: number;
  ticketCapacity: number;
  revenue: string;
  thumbnail: string | null;
  color: string;
  readiness: { total: number; done: number };
}

export interface Requirement {
  id: string;
  label: string;
  description: string;
  satisfied: boolean;
  icon: "crew" | "stream" | "ticket" | "image" | "calendar";
}

export interface EventDetail extends EventSummary {
  venue: string;
  ticketPrice: number;
  viewers: number;
  peakViewers: number;
  duration: string;
  requirements: Requirement[];
}
