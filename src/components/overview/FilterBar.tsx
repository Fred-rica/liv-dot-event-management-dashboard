"use client";

import { EventState } from "@/lib/types";
import { EventSummary } from "@/lib/types";
import { ThemeTokens } from "@/lib/theme";
import { SearchIcon } from "@/components/ui/Icons";

const FILTERS = ["All", "Draft", "Scheduled", "Ready", "Live", "Completed", "Replay"];

interface Props {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  events: EventSummary[];
  tokens: ThemeTokens;
  mobile?: boolean;
}

export function FilterBar({ activeFilter, onFilterChange, events, tokens: t, mobile }: Props) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      marginBottom: 20, gap: 12,
    }}>
      <div style={{
        display: "flex", gap: 4,
        overflowX: mobile ? "auto" : undefined,
        flexWrap: mobile ? "nowrap" : "wrap",
        WebkitOverflowScrolling: "touch",
        paddingBottom: mobile ? 4 : 0,
      }}>
        {FILTERS.map((f) => {
          const isActive = activeFilter === f;
          const stateKey = f.toUpperCase() as EventState;
          const count = f === "All" ? events.length : events.filter(e => e.state === stateKey).length;
          return (
            <button
              key={f}
              onClick={() => onFilterChange(f)}
              style={{
                background: isActive ? t.filterActiveBg : "transparent",
                border: isActive ? `1px solid ${t.filterActiveBorder}` : "1px solid transparent",
                color: isActive ? t.filterActiveText : t.filterInactiveText,
                padding: mobile ? "10px 14px" : "7px 14px",
                borderRadius: 6, fontSize: 11, fontFamily: "inherit",
                cursor: "pointer", letterSpacing: "0.03em",
                transition: "all 0.2s",
                display: "flex", alignItems: "center", gap: 6,
                flexShrink: 0, whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = t.filterHoverText; }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = t.filterInactiveText; }}
            >
              {f}
              {count > 0 && (
                <span style={{
                  fontSize: 10,
                  color: isActive ? t.filterCountActive : t.filterCountInactive,
                  background: t.filterCountBg, padding: "1px 6px", borderRadius: 10,
                }}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {!mobile && (
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "7px 14px", background: t.searchBg,
          border: `1px solid ${t.searchBorder}`, borderRadius: 6,
          flexShrink: 0,
        }}>
          <SearchIcon style={{ color: t.searchIcon }} />
          <span style={{ fontSize: 11, color: t.searchText }}>Search events...</span>
        </div>
      )}
    </div>
  );
}
