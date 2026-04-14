"use client";

import { EventState } from "@/lib/types";
import { getStateBadgeLabel, getStateStyle, Theme } from "@/lib/theme";

interface Props {
  state: EventState;
  theme: Theme;
}

export function StateBadge({ state, theme }: Props) {
  const s = getStateStyle(state, theme);
  return (
    <span style={{
      fontSize: 10, fontWeight: 600, letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: s.text, background: s.bg,
      border: `1px solid ${s.border}`,
      padding: "4px 12px", borderRadius: 20,
      display: "inline-flex", alignItems: "center", gap: 5,
    }}>
      <span style={{
        width: 5, height: 5, borderRadius: "50%", background: s.dot,
        animation: state === "LIVE" ? "pulse 1.5s infinite" : "none",
      }}/>
      {getStateBadgeLabel(state)}
    </span>
  );
}
