"use client";

import { FONT_SANS } from "@/lib/theme";

interface Props {
  label: string;
  value: string | number;
  accent: string;
  bg: string;
  border: string;
  labelColor: string;
  padding?: string;
  fontSize?: number;
}

export function StatCard({ label, value, accent, bg, border, labelColor, padding = "20px 22px", fontSize = 24 }: Props) {
  return (
    <div style={{
      padding,
      background: bg, border: `1px solid ${border}`,
      borderRadius: 10, position: "relative", overflow: "hidden",
      transition: "background 0.4s ease, border-color 0.4s ease",
    }}>
      <div style={{
        position: "absolute", top: 0, left: 0, width: 3, height: "100%",
        background: accent, opacity: 0.4, borderRadius: "0 2px 2px 0",
      }}/>
      <div style={{
        fontSize: 10, color: labelColor, letterSpacing: "0.1em",
        textTransform: "uppercase", fontWeight: 600, marginBottom: 8,
      }}>
        {label}
      </div>
      <div style={{ fontSize, fontWeight: 300, fontFamily: FONT_SANS }}>
        {value}
      </div>
    </div>
  );
}
