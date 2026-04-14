"use client";

import { Requirement, EventState } from "@/lib/types";
import { ThemeTokens, getStateStyle, Theme } from "@/lib/theme";
import { RequirementItem } from "./RequirementItem";

interface Props {
  requirements: Requirement[];
  eventState: EventState;
  onToggle: (id: string) => void;
  theme: Theme;
  tokens: ThemeTokens;
  mobile?: boolean;
}

function isToggleable(state: EventState) {
  return !["LIVE", "COMPLETED", "REPLAY"].includes(state);
}

export function ReadinessChecklist({ requirements, eventState, onToggle, theme, tokens: t, mobile }: Props) {
  const allSatisfied = requirements.every((r) => r.satisfied);
  const satisfiedCount = requirements.filter((r) => r.satisfied).length;
  const colors = getStateStyle(eventState, theme);
  const toggleable = isToggleable(eventState);
  const cardPad = mobile ? 20 : 28;

  return (
    <div style={{
      background: t.cardBg, border: `1px solid ${t.cardBorder}`, borderRadius: 12,
      padding: cardPad, position: "relative", overflow: "hidden",
      transition: "background 0.4s ease, border-color 0.4s ease",
    }}>
      {/* Progress bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: t.progressTrack }}>
        <div style={{
          height: "100%", width: `${(satisfiedCount / requirements.length) * 100}%`,
          background: allSatisfied ? "#059669" : colors.accent, transition: "all 0.5s ease",
        }}/>
      </div>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 10, color: t.textFaint, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}>
            Operational Readiness
          </div>
          <div style={{ fontSize: 22, fontWeight: 300, marginTop: 4, fontFamily: "'Instrument Sans', sans-serif" }}>
            {satisfiedCount}<span style={{ color: t.textFaintest }}>/{requirements.length}</span>
          </div>
        </div>
        <div style={{
          fontSize: 11, color: allSatisfied ? t.allClearText : t.blockingText,
          background: allSatisfied ? t.allClearBg : t.blockingBg,
          padding: "5px 12px", borderRadius: 20,
          border: `1px solid ${allSatisfied ? t.allClearBorder : t.blockingBorder}`,
        }}>
          {allSatisfied ? "All Clear" : `${requirements.length - satisfiedCount} Blocking`}
        </div>
      </div>

      {/* Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {requirements.map((req) => (
          <RequirementItem
            key={req.id}
            requirement={req}
            onToggle={() => onToggle(req.id)}
            toggleable={toggleable}
            tokens={t}
            mobile={mobile}
          />
        ))}
      </div>

      {toggleable && (
        <div style={{ marginTop: 16, fontSize: 11, color: t.textFaintest, textAlign: "center" }}>
          Click items to toggle for demo
        </div>
      )}
    </div>
  );
}
