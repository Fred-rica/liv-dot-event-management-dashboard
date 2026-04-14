"use client";

import { StatCard } from "@/components/ui/StatCard";
import { ThemeTokens } from "@/lib/theme";

interface StatItem {
  label: string;
  value: string | number;
  accent: string;
}

interface Props {
  stats: StatItem[];
  tokens: ThemeTokens;
  mobile?: boolean;
  tablet?: boolean;
}

export function StatsGrid({ stats, tokens: t, mobile, tablet }: Props) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: (mobile || tablet) ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
      gap: 12,
      marginBottom: 36,
    }}>
      {stats.map((stat, i) => (
        <StatCard
          key={i}
          label={stat.label}
          value={stat.value}
          accent={stat.accent}
          bg={t.statBg}
          border={t.statBorder}
          labelColor={t.textMuted}
          padding={mobile ? "16px 18px" : "20px 22px"}
          fontSize={mobile ? 20 : 24}
        />
      ))}
    </div>
  );
}
