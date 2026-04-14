"use client";

import { EventSummary } from "@/lib/types";
import { ThemeTokens, Theme, FONT_SANS } from "@/lib/theme";
import { StateBadge } from "@/components/ui/StateBadge";
import { PlayIcon, ChevronRightIcon } from "@/components/ui/Icons";

interface Props {
  event: EventSummary;
  isHovered: boolean;
  onHover: (id: number | null) => void;
  onClick: () => void;
  tokens: ThemeTokens;
  theme: Theme;
  mobile?: boolean;
  tablet?: boolean;
}

export function EventCard({ event, isHovered, onHover, onClick, tokens: t, theme, mobile, tablet }: Props) {
  const readinessPercent = (event.readiness.done / event.readiness.total) * 100;
  const isActionable = ["DRAFT", "SCHEDULED", "READY"].includes(event.state);

  if (mobile) {
    return (
      <div
        onClick={onClick}
        style={{
          padding: "16px 18px",
          background: t.cardBg,
          border: `1px solid ${t.cardBorder}`,
          borderRadius: 10, cursor: "pointer",
          position: "relative", overflow: "hidden",
          transition: "all 0.25s ease",
        }}
      >
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0,
          width: 3, background: event.color, opacity: 0.4,
        }}/>

        {/* Title row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 500, fontFamily: FONT_SANS, marginBottom: 4 }}>
              {event.title}
            </div>
            <div style={{ fontSize: 11, color: t.textMuted }}>
              {event.date} · {event.time}
            </div>
          </div>
          <ChevronRightIcon style={{ color: t.chevronHover, flexShrink: 0, marginLeft: 8 }} />
        </div>

        {/* Inline stats */}
        <div style={{
          display: "flex", alignItems: "center", gap: 12,
          fontSize: 11, color: t.textMuted, marginBottom: 12,
        }}>
          <span>{event.ticketsSold.toLocaleString()} tickets</span>
          <span style={{ color: t.textFaint }}>·</span>
          <span>{event.revenue}</span>
          {isActionable && (
            <>
              <span style={{ color: t.textFaint }}>·</span>
              <span style={{ color: readinessPercent === 100 ? t.readinessGood : t.readinessWarn }}>
                {event.readiness.done}/{event.readiness.total} ready
              </span>
            </>
          )}
        </div>

        <StateBadge state={event.state} theme={theme} />
      </div>
    );
  }

  // Tablet: 3 columns
  if (tablet) {
    return (
      <div
        onMouseEnter={() => onHover(event.id)}
        onMouseLeave={() => onHover(null)}
        onClick={onClick}
        style={{
          display: "grid", gridTemplateColumns: "1fr 120px 140px",
          alignItems: "center", padding: "20px 24px",
          background: isHovered ? t.cardBgHover : t.cardBg,
          border: `1px solid ${isHovered ? t.cardBorderHover : t.cardBorder}`,
          borderRadius: 10, cursor: "pointer",
          position: "relative", overflow: "hidden",
          transition: "all 0.25s ease",
        }}
      >
        <AccentBar color={event.color} opacity={isHovered ? 0.6 : 0.2} />
        <EventInfo event={event} isHovered={isHovered} tokens={t} />
        <TicketsCell event={event} tokens={t} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10 }}>
          <StateBadge state={event.state} theme={theme} />
          <ChevronRightIcon style={{
            color: isHovered ? t.chevronHover : t.chevronDefault,
            transition: "all 0.2s",
            transform: isHovered ? "translateX(2px)" : "none",
          }} />
        </div>
      </div>
    );
  }

  // Desktop: 5 columns
  return (
    <div
      onMouseEnter={() => onHover(event.id)}
      onMouseLeave={() => onHover(null)}
      onClick={onClick}
      style={{
        display: "grid", gridTemplateColumns: "1fr 140px 140px 100px 160px",
        alignItems: "center", padding: "20px 24px",
        background: isHovered ? t.cardBgHover : t.cardBg,
        border: `1px solid ${isHovered ? t.cardBorderHover : t.cardBorder}`,
        borderRadius: 10, cursor: "pointer",
        position: "relative", overflow: "hidden",
        transition: "all 0.25s ease",
      }}
    >
      <AccentBar color={event.color} opacity={isHovered ? 0.6 : 0.2} />
      <EventInfo event={event} isHovered={isHovered} tokens={t} />
      <TicketsCell event={event} tokens={t} />
      <RevenueCell event={event} tokens={t} />
      <ReadinessCell event={event} tokens={t} isActionable={isActionable} readinessPercent={readinessPercent} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10 }}>
        <StateBadge state={event.state} theme={theme} />
        <ChevronRightIcon style={{
          color: isHovered ? t.chevronHover : t.chevronDefault,
          transition: "all 0.2s",
          transform: isHovered ? "translateX(2px)" : "none",
        }} />
      </div>
    </div>
  );
}

// ── Sub-cells (internal) ──────────────────────────────────────────

function AccentBar({ color, opacity }: { color: string; opacity: number }) {
  return (
    <div style={{
      position: "absolute", left: 0, top: 0, bottom: 0,
      width: 3, background: color, opacity, transition: "opacity 0.3s",
    }}/>
  );
}

function EventInfo({ event, isHovered, tokens: t }: { event: EventSummary; isHovered: boolean; tokens: ThemeTokens }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{
        width: 48, height: 48, borderRadius: 8, flexShrink: 0,
        background: `linear-gradient(135deg, ${event.color}20, ${event.color}08)`,
        border: `1px solid ${event.color}20`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <PlayIcon style={{ stroke: event.color }} />
      </div>
      <div>
        <div style={{
          fontSize: 14, fontWeight: 500, fontFamily: FONT_SANS,
          color: isHovered ? t.textHover : t.text,
          transition: "color 0.2s", marginBottom: 4,
        }}>
          {event.title}
        </div>
        <div style={{ fontSize: 11, color: t.textMuted, display: "flex", alignItems: "center", gap: 8 }}>
          <span>{event.date}</span>
          <span style={{ color: t.textFaint }}>·</span>
          <span>{event.time}</span>
        </div>
      </div>
    </div>
  );
}

function TicketsCell({ event, tokens: t }: { event: EventSummary; tokens: ThemeTokens }) {
  return (
    <div>
      <div style={{ fontSize: 13, fontWeight: 400, fontFamily: FONT_SANS }}>{event.ticketsSold.toLocaleString()}</div>
      <div style={{ fontSize: 10, color: t.textFaint, marginTop: 2 }}>of {event.ticketCapacity.toLocaleString()}</div>
    </div>
  );
}

function RevenueCell({ event, tokens: t }: { event: EventSummary; tokens: ThemeTokens }) {
  return (
    <div>
      <div style={{ fontSize: 13, fontWeight: 400, fontFamily: FONT_SANS }}>{event.revenue}</div>
      <div style={{ fontSize: 10, color: t.textFaint, marginTop: 2 }}>revenue</div>
    </div>
  );
}

function ReadinessCell({ event, tokens: t, isActionable, readinessPercent }: {
  event: EventSummary; tokens: ThemeTokens; isActionable: boolean; readinessPercent: number;
}) {
  if (!isActionable) return <span style={{ fontSize: 11, color: t.textFaint }}>—</span>;
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: readinessPercent === 100 ? t.readinessGood : t.readinessWarn }}>
          {event.readiness.done}/{event.readiness.total}
        </span>
      </div>
      <div style={{ width: 60, height: 3, background: t.progressTrack, borderRadius: 2, overflow: "hidden" }}>
        <div style={{
          width: `${readinessPercent}%`, height: "100%",
          background: readinessPercent === 100 ? t.readinessBarGood : t.readinessBarWarn,
          borderRadius: 2, transition: "width 0.3s",
        }}/>
      </div>
    </div>
  );
}
