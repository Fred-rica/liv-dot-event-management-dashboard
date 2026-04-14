"use client";

import { EventState, Requirement } from "@/lib/types";
import { ThemeTokens, getStateStyle, Theme } from "@/lib/theme";
import { LockIcon, ArrowRightIcon } from "@/components/ui/Icons";

const STATE_DESCRIPTIONS: Record<EventState, string> = {
  DRAFT: "Event created — configure details to proceed",
  SCHEDULED: "Scheduled — complete all requirements to go live",
  READY: "All systems go — ready to broadcast",
  LIVE: "Currently broadcasting to viewers",
  COMPLETED: "Broadcast ended successfully",
  REPLAY: "Catch-up viewing is available",
};

const STATE_LABELS: Record<EventState, string> = {
  DRAFT: "Draft", SCHEDULED: "Scheduled", READY: "Ready for Streaming",
  LIVE: "Live", COMPLETED: "Completed", REPLAY: "Replay Available",
};

interface Props {
  eventState: EventState;
  requirements: Requirement[];
  allSatisfied: boolean;
  canAdvance: boolean;
  transitioning: boolean;
  onAdvance: () => void;
  getNextAction: () => string | null;
  theme: Theme;
  tokens: ThemeTokens;
  mobile?: boolean;
}

export function ActionPanel({
  eventState, requirements, allSatisfied, canAdvance, transitioning,
  onAdvance, getNextAction, theme, tokens: t, mobile,
}: Props) {
  const colors = getStateStyle(eventState, theme);
  const action = getNextAction();
  const cardPad = mobile ? 20 : 28;

  return (
    <div style={{
      background: colors.bg, border: `1px solid ${colors.accent}25`, borderRadius: 12, padding: cardPad,
      transition: "all 0.5s ease",
    }}>
      <div style={{
        fontSize: 10, color: t.textFaint, letterSpacing: "0.15em",
        textTransform: "uppercase", fontWeight: 600, marginBottom: 12,
      }}>
        Current State
      </div>
      <div style={{ fontSize: 15, color: colors.text, marginBottom: 6, fontWeight: 500, transition: "color 0.5s" }}>
        {STATE_LABELS[eventState]}
      </div>
      <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 24, lineHeight: 1.5 }}>
        {STATE_DESCRIPTIONS[eventState]}
      </div>

      {/* Blocked warning */}
      {eventState === "SCHEDULED" && !allSatisfied && (
        <div style={{
          background: t.blockedBg, border: `1px solid ${t.blockedBorder}`, borderRadius: 8,
          padding: "12px 16px", marginBottom: 16, fontSize: 12, color: t.blockedText, lineHeight: 1.5,
        }}>
          <span style={{ fontWeight: 600 }}>Blocked:</span>{" "}
          {requirements.filter((r) => !r.satisfied).map((r) => r.label).join(", ")} must be completed before the event can be marked as ready.
        </div>
      )}

      {/* Action button */}
      {action && (
        <button
          onClick={onAdvance}
          disabled={transitioning || (eventState === "SCHEDULED" && !allSatisfied)}
          style={{
            width: "100%", padding: "14px 24px", minHeight: 44,
            background: canAdvance
              ? eventState === "READY" ? "#059669" : eventState === "LIVE" ? "#dc2626" : colors.accent
              : t.disabledBg,
            color: canAdvance ? "#fff" : t.disabledText,
            border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600,
            fontFamily: "inherit", cursor: canAdvance ? "pointer" : "not-allowed",
            letterSpacing: "0.03em", transition: "all 0.3s ease",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            opacity: transitioning ? 0.6 : 1,
          }}
          onMouseEnter={(e) => { if (canAdvance) (e.target as HTMLElement).style.filter = "brightness(1.15)"; }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.filter = "none"; }}
        >
          {transitioning ? (
            <span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>&#x27F3;</span>
          ) : (
            <>
              {!canAdvance && <LockIcon />}
              {action}
              {canAdvance && <ArrowRightIcon />}
            </>
          )}
        </button>
      )}

      {/* Replay complete */}
      {eventState === "REPLAY" && (
        <div style={{
          textAlign: "center", color: t.replayCompleteText, fontSize: 13,
          padding: "14px", background: t.replayCompleteBg, borderRadius: 8,
          border: `1px solid ${t.replayCompleteBorder}`,
        }}>
          Event lifecycle complete
        </div>
      )}
    </div>
  );
}
