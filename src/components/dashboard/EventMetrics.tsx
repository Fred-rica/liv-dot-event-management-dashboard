"use client";

import { ThemeTokens, FONT_SANS } from "@/lib/theme";

interface MetricItem {
  label: string;
  value: string;
  sub: string;
}

interface Props {
  metrics: MetricItem[];
  tokens: ThemeTokens;
  mobile?: boolean;
}

export function EventMetrics({ metrics, tokens: t, mobile }: Props) {
  const cardPad = mobile ? 20 : 28;
  const valueFontSize = mobile ? 18 : 20;

  return (
    <div style={{
      background: t.cardBg, border: `1px solid ${t.cardBorder}`, borderRadius: 12, padding: cardPad,
      transition: "background 0.4s ease, border-color 0.4s ease",
    }}>
      <div style={{
        fontSize: 10, color: t.textFaint, letterSpacing: "0.15em",
        textTransform: "uppercase", fontWeight: 600, marginBottom: 20,
      }}>
        Event Metrics
      </div>
      <div style={{
        display: "grid",
        gridTemplateColumns: mobile ? "1fr" : "1fr 1fr",
        gap: mobile ? 12 : 16,
      }}>
        {metrics.map((stat, i) => (
          <div key={i} style={{
            padding: "14px 16px", background: t.statBg, borderRadius: 8,
            border: `1px solid ${t.statBorder}`,
            transition: "background 0.4s ease, border-color 0.4s ease",
          }}>
            <div style={{
              fontSize: 10, color: t.textFaint, letterSpacing: "0.08em",
              textTransform: "uppercase", marginBottom: 6,
            }}>
              {stat.label}
            </div>
            <div style={{ fontSize: valueFontSize, fontWeight: 300, fontFamily: FONT_SANS }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 10, color: t.textFaintest, marginTop: 2 }}>{stat.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
