"use client";

import { useRouter } from "next/navigation";
import { EventDetail, EventState } from "@/lib/types";
import { ThemeTokens, StateStyle, Theme, FONT_SANS } from "@/lib/theme";
import { SunIcon, MoonIcon, LiveDotIcon, ArrowLeftIcon } from "@/components/ui/Icons";

interface Props {
  event: EventDetail;
  eventState: EventState;
  stateStyle: StateStyle;
  liveTimer: string;
  theme: Theme;
  onToggleTheme: () => void;
  tokens: ThemeTokens;
  mobile?: boolean;
}

export function DashboardHeader({ event, eventState, stateStyle, liveTimer, theme, onToggleTheme, tokens, mobile }: Props) {
  const router = useRouter();

  const ThemeButton = (
    <button onClick={onToggleTheme} style={{
      background: tokens.btnBg, border: `1px solid ${tokens.btnBorder}`, color: tokens.textMuted,
      padding: "8px 10px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit",
      transition: "all 0.3s ease", display: "flex", alignItems: "center", justifyContent: "center",
      minHeight: 44,
    }}
    onMouseEnter={(e) => { e.currentTarget.style.background = tokens.btnHoverBg; e.currentTarget.style.color = tokens.btnHoverText; }}
    onMouseLeave={(e) => { e.currentTarget.style.background = tokens.btnBg; e.currentTarget.style.color = tokens.textMuted; }}
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );

  return (
    <div style={{
      display: "flex",
      flexDirection: mobile ? "column" : "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: mobile ? 32 : 48,
      gap: mobile ? 16 : 0,
    }}>
      <div style={{ width: "100%" }}>
        {/* Back button row */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          marginBottom: mobile ? 12 : 0,
        }}>
          <button onClick={() => router.push("/")} style={{
            background: "transparent", border: "none", color: tokens.textMuted,
            padding: 0, fontSize: 12, cursor: "pointer", fontFamily: "inherit",
            display: "flex", alignItems: "center", gap: 6, marginBottom: mobile ? 12 : 16,
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = tokens.text; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = tokens.textMuted; }}
          >
            <ArrowLeftIcon /> Back to Events
          </button>
          {mobile && ThemeButton}
        </div>

        {/* State badge + live timer */}
        <div style={{
          display: "flex", alignItems: mobile ? "flex-start" : "center",
          flexDirection: mobile ? "column" : "row",
          gap: mobile ? 8 : 12, marginBottom: 8,
        }}>
          <span style={{
            fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase",
            color: tokens.badgeTextOnAccent, background: stateStyle.text, padding: "3px 10px", borderRadius: 4,
            transition: "all 0.5s ease",
          }}>
            {stateStyle.label}
          </span>
          {eventState === "LIVE" && (
            <span style={{
              display: "flex", alignItems: "center", gap: 6,
              color: "#ff4444", fontSize: 12, fontWeight: 600,
            }}>
              <span style={{ animation: "pulse 1.5s infinite" }}><LiveDotIcon /></span>
              {liveTimer}
            </span>
          )}
        </div>

        {/* Title + subtitle */}
        <h1 style={{
          fontSize: mobile ? 22 : 28, fontWeight: 300, margin: 0, letterSpacing: "-0.02em",
          fontFamily: FONT_SANS, color: tokens.text,
        }}>
          {event.title}
        </h1>
        <p style={{ fontSize: mobile ? 12 : 13, color: tokens.textMuted, margin: "6px 0 0", letterSpacing: "0.02em" }}>
          {event.host} · {event.date} · {event.time}
        </p>
      </div>

      {/* Theme toggle - desktop/tablet */}
      {!mobile && <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>{ThemeButton}</div>}
    </div>
  );
}
