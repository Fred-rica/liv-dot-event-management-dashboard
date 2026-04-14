"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { useBreakpoints } from "@/hooks/useMediaQuery";
import { getTokens, getStateStyle, Theme } from "@/lib/theme";
import { fetchEventById, toggleRequirement as apiToggle, advanceEventState } from "@/lib/api";
import { EventDetail, EventState, Requirement } from "@/lib/types";
import { FadeIn } from "@/components/ui/FadeIn";
import { Notification } from "@/components/ui/Notification";
import { Footer } from "@/components/ui/Footer";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { DashboardPlaceholder } from "@/components/dashboard/LoadingState";
import { StatePipeline } from "@/components/dashboard/StatePipeline";
import { ReadinessChecklist } from "@/components/dashboard/ReadinessChecklist";
import { EventMetrics } from "@/components/dashboard/EventMetrics";
import { ActionPanel } from "@/components/dashboard/ActionPanel";

const STATES: EventState[] = ["DRAFT", "SCHEDULED", "READY", "LIVE", "COMPLETED", "REPLAY"];

export default function EventDashboard() {
  const params = useParams();
  const eventId = Number(params.id);
  const { mobile, tablet } = useBreakpoints();

  const [event, setEvent] = useState<EventDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [eventState, setEventState] = useState<EventState>("DRAFT");
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [transitioning, setTransitioning] = useState(false);
  const [liveTimer, setLiveTimer] = useState(0);
  const [viewers, setViewers] = useState(0);
  const [peakViewers, setPeakViewers] = useState(0);
  const [notification, setNotification] = useState<{ msg: string; type: "error" | "success" | "info" } | null>(null);
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");

  const tokens = getTokens(theme);
  const stateStyle = getStateStyle(eventState, theme);
  const allSatisfied = requirements.every((r) => r.satisfied);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchEventById(eventId);
      if (data) {
        setEvent(data);
        setEventState(data.state);
        setRequirements(data.requirements);
        setViewers(data.viewers);
        setPeakViewers(data.peakViewers);
      }
      setLoading(false);
    };
    load();
  }, [eventId]);

  useEffect(() => {
    if (eventState !== "LIVE") return;
    const interval = setInterval(() => setLiveTimer((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [eventState]);

  useEffect(() => {
    if (eventState !== "LIVE") return;
    const interval = setInterval(() => {
      setViewers((v) => {
        const delta = Math.floor(Math.random() * 40) - 10;
        const nv = Math.max(0, v + delta);
        setPeakViewers((p) => Math.max(p, nv));
        return nv;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [eventState]);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600).toString().padStart(1, "0");
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  const showNotification = (msg: string, type: "error" | "success" | "info" = "info") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleToggleRequirement = async (id: string) => {
    if (["LIVE", "COMPLETED", "REPLAY"].includes(eventState)) return;
    try {
      const updated = await apiToggle(eventId, id);
      setRequirements(updated);
    } catch {
      showNotification("Failed to update requirement", "error");
    }
  };

  const canAdvance = useCallback(() => {
    const idx = STATES.indexOf(eventState);
    if (idx >= STATES.length - 1) return false;
    if (eventState === "SCHEDULED" && !allSatisfied) return false;
    return true;
  }, [eventState, allSatisfied]);

  const getNextAction = (): string | null => {
    const actions: Record<EventState, string | null> = {
      DRAFT: "Schedule Event",
      SCHEDULED: allSatisfied ? "Mark as Ready" : "Complete Requirements",
      READY: "Go Live",
      LIVE: "End Broadcast",
      COMPLETED: "Enable Replay",
      REPLAY: null,
    };
    return actions[eventState];
  };

  const handleAdvance = async () => {
    if (!canAdvance()) {
      const missing = requirements.filter((r) => !r.satisfied).map((r) => r.label);
      showNotification(`Blocked: ${missing.join(", ")}`, "error");
      return;
    }
    setTransitioning(true);
    try {
      const next = await advanceEventState(eventId);
      setEventState(next);
      if (next === "LIVE") {
        const initial = Math.floor(Math.random() * 200) + 100;
        setViewers(initial);
        setPeakViewers(initial);
        setLiveTimer(0);
      }
      showNotification(`Event is now: ${getStateStyle(next, theme).label}`, "success");
    } catch (e: unknown) {
      showNotification(e instanceof Error ? e.message : "Transition failed", "error");
    } finally {
      setTransitioning(false);
    }
  };

  const metrics = event
    ? [
        { label: "Tickets Sold", value: event.ticketsSold.toLocaleString(), sub: `of ${event.ticketCapacity.toLocaleString()}` },
        { label: "Revenue", value: event.revenue, sub: "gross" },
        { label: eventState === "LIVE" ? "Current Viewers" : "Viewers", value: eventState === "LIVE" ? viewers.toLocaleString() : "—", sub: eventState === "LIVE" ? `peak: ${peakViewers}` : "not live" },
        { label: "Duration", value: eventState === "LIVE" ? formatTime(liveTimer) : event.duration, sub: eventState === "LIVE" ? "elapsed" : "total" },
      ]
    : [];

  if (loading) return <DashboardPlaceholder variant="loading" />;
  if (!event) return <DashboardPlaceholder variant="not-found" />;

  return (
    <DashboardShell tokens={tokens} stateStyle={stateStyle} theme={theme}>
      {notification && <Notification message={notification.msg} type={notification.type} tokens={tokens} mobile={mobile} />}

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: mobile ? "24px 16px" : "40px 24px", position: "relative", zIndex: 1 }}>
        <FadeIn mounted={mounted}>
          <DashboardHeader event={event} eventState={eventState} stateStyle={stateStyle} liveTimer={formatTime(liveTimer)} theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} tokens={tokens} mobile={mobile} />
        </FadeIn>

        <FadeIn mounted={mounted} delay="0.1s">
          <StatePipeline currentState={eventState} allSatisfied={allSatisfied} theme={theme} tokens={tokens} mobile={mobile} />
        </FadeIn>

        <FadeIn mounted={mounted} delay="0.2s">
          <DashboardGrid tablet={tablet}>
            <ReadinessChecklist requirements={requirements} eventState={eventState} onToggle={handleToggleRequirement} theme={theme} tokens={tokens} mobile={mobile} />
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <EventMetrics metrics={metrics} tokens={tokens} mobile={mobile} />
              <ActionPanel eventState={eventState} requirements={requirements} allSatisfied={allSatisfied} canAdvance={canAdvance()} transitioning={transitioning} onAdvance={handleAdvance} getNextAction={getNextAction} theme={theme} tokens={tokens} mobile={mobile} />
            </div>
          </DashboardGrid>
        </FadeIn>

        <FadeIn mounted={mounted} delay="0.4s">
          <Footer label="Host Event Dashboard · Prototype" borderColor={tokens.footerBorder} textColor={tokens.footerText} sepColor={tokens.footerSep} mobile={mobile} />
        </FadeIn>
      </div>
    </DashboardShell>
  );
}
