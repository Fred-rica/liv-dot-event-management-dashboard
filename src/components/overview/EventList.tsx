"use client";

import { useRouter } from "next/navigation";
import { EventSummary } from "@/lib/types";
import { ThemeTokens, Theme } from "@/lib/theme";
import { EventCard } from "./EventCard";
import { EventTableHeader } from "./EventTableHeader";

interface Props {
  events: EventSummary[];
  hoveredCard: number | null;
  onHover: (id: number | null) => void;
  tokens: ThemeTokens;
  theme: Theme;
  mobile?: boolean;
  tablet?: boolean;
}

export function EventList({ events, hoveredCard, onHover, tokens: tk, theme, mobile, tablet }: Props) {
  const router = useRouter();

  if (events.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "80px 0", color: tk.textFaint, fontSize: 13 }}>
        No events match this filter.
      </div>
    );
  }

  return (
    <>
      {!tablet && <EventTableHeader count={events.length} tokens={tk} />}

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            isHovered={hoveredCard === event.id}
            onHover={onHover}
            onClick={() => router.push(`/events/${event.id}`)}
            tokens={tk}
            theme={theme}
            mobile={mobile}
            tablet={tablet}
          />
        ))}
      </div>
    </>
  );
}
