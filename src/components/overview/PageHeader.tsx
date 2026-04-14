"use client";

import { ThemeTokens, FONT_SANS } from "@/lib/theme";

interface Props {
  tokens: ThemeTokens;
  mobile?: boolean;
}

export function PageHeader({ tokens: tk, mobile }: Props) {
  return (
    <div style={{ marginBottom: mobile ? 28 : 40 }}>
      <div style={{
        fontSize: 10, color: tk.textMuted, letterSpacing: "0.15em",
        textTransform: "uppercase", fontWeight: 600, marginBottom: 8,
      }}>
        Dashboard
      </div>
      <h1 style={{
        fontSize: mobile ? 24 : 32, fontWeight: 300, margin: 0,
        fontFamily: FONT_SANS, letterSpacing: "-0.03em",
      }}>
        Your Events
      </h1>
      <p style={{ fontSize: 13, color: tk.textMuted, marginTop: 6 }}>
        Manage, configure, and take your events live.
      </p>
    </div>
  );
}
