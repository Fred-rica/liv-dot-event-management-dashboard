"use client";

import { ThemeTokens } from "@/lib/theme";

interface Props {
  count: number;
  tokens: ThemeTokens;
}

/** Column headers for the desktop event table. */
export function EventTableHeader({ count, tokens: tk }: Props) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 140px 140px 100px 160px",
      padding: "0 24px 12px",
      fontSize: 10, color: tk.textFaint, letterSpacing: "0.08em", textTransform: "uppercase",
    }}>
      <span>{count} event{count !== 1 ? "s" : ""}</span>
      <span>Tickets</span>
      <span>Revenue</span>
      <span>Readiness</span>
      <span style={{ textAlign: "right" }}>Status</span>
    </div>
  );
}
