"use client";

import { useState, useEffect } from "react";
import { useBreakpoints } from "@/hooks/useMediaQuery";
import { getTokens, Theme } from "@/lib/theme";
import { fetchEvents } from "@/lib/api";
import { EventSummary } from "@/lib/types";
import { PageShell } from "@/components/ui/PageShell";
import { FadeIn } from "@/components/ui/FadeIn";
import { Footer } from "@/components/ui/Footer";
import { NavBar } from "@/components/layout/NavBar";
import { PageHeader } from "@/components/overview/PageHeader";
import { StatsGrid } from "@/components/overview/StatsGrid";
import { FilterBar } from "@/components/overview/FilterBar";
import { EventList } from "@/components/overview/EventList";

export default function EventsOverview() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [events, setEvents] = useState<EventSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const { mobile, tablet } = useBreakpoints();

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    const load = async () => {
      const data = await fetchEvents();
      setEvents(data);
      setLoading(false);
    };
    load();
  }, []);

  const tk = getTokens(theme);

  const filtered = activeFilter === "All"
    ? events
    : events.filter((e) => e.state === activeFilter.toUpperCase());

  const stats = [
    { label: "Total Events", value: events.length, accent: tk.navAccent },
    { label: "Upcoming", value: events.filter((e) => ["DRAFT", "SCHEDULED", "READY"].includes(e.state)).length, accent: "#7c83ff" },
    { label: "Total Revenue", value: "\u20A694.0M", accent: "#059669" },
    { label: "Tickets Sold", value: events.reduce((a, e) => a + e.ticketsSold, 0).toLocaleString(), accent: "#f59e0b" },
  ];

  return (
    <PageShell tokens={tk}>
      <FadeIn mounted={mounted} direction="down">
        <NavBar currentPath="/" theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} tokens={tk} mobile={mobile} tablet={tablet} />
      </FadeIn>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: mobile ? "24px 16px" : tablet ? "32px 24px" : "40px 32px" }}>
        <FadeIn mounted={mounted} delay="0.1s">
          <PageHeader tokens={tk} mobile={mobile} />
        </FadeIn>

        {loading ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: tk.textMuted, fontSize: 13 }}>
            Loading events...
          </div>
        ) : (
          <>
            <FadeIn mounted={mounted} delay="0.15s">
              <StatsGrid stats={stats} tokens={tk} mobile={mobile} tablet={tablet} />
            </FadeIn>

            <FadeIn mounted={mounted} delay="0.2s">
              <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} events={events} tokens={tk} mobile={mobile} />
            </FadeIn>

            <FadeIn mounted={mounted} delay="0.25s">
              <EventList events={filtered} hoveredCard={hoveredCard} onHover={setHoveredCard} tokens={tk} theme={theme} mobile={mobile} tablet={tablet} />
            </FadeIn>
          </>
        )}

        <FadeIn mounted={mounted} delay="0.5s">
          <Footer label="Host Portal · Events Overview" borderColor={tk.footerBorder} textColor={tk.footerText} sepColor={tk.footerSep} mobile={mobile} />
        </FadeIn>
      </div>
    </PageShell>
  );
}
