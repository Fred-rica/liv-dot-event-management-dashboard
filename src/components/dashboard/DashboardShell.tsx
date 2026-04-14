"use client";

import { ReactNode } from "react";
import { ThemeTokens, StateStyle, Theme, FONT_MONO } from "@/lib/theme";

interface Props {
  tokens: ThemeTokens;
  stateStyle: StateStyle;
  theme: Theme;
  children: ReactNode;
}

/** Root wrapper for the event dashboard with state-tinted ambient gradient. */
export function DashboardShell({ tokens, stateStyle, theme, children }: Props) {
  return (
    <div style={{
      minHeight: "100vh", background: tokens.pageBg, color: tokens.text,
      fontFamily: FONT_MONO,
      position: "relative", overflow: "hidden",
      transition: "background 0.4s ease, color 0.4s ease",
    }}>
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none",
        background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${stateStyle.accent}${theme === "dark" ? "18" : "12"} 0%, transparent 70%)`,
        transition: "background 1s ease",
      }}/>
      {children}
    </div>
  );
}
