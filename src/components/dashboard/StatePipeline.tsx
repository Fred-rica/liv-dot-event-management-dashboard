"use client";

import { EventState } from "@/lib/types";
import { ThemeTokens, getStateStyle, Theme, StateStyle } from "@/lib/theme";
import { CheckIcon, LockIcon, LiveDotIcon } from "@/components/ui/Icons";

const STATES: EventState[] = ["DRAFT", "SCHEDULED", "READY", "LIVE", "COMPLETED", "REPLAY"];

const LABEL_MAP: Record<EventState, string> = {
  DRAFT: "Draft", SCHEDULED: "Scheduled", READY: "Ready for Streaming",
  LIVE: "Live", COMPLETED: "Completed", REPLAY: "Replay Available",
};

interface Props {
  currentState: EventState;
  allSatisfied: boolean;
  theme: Theme;
  tokens: ThemeTokens;
  mobile?: boolean;
}

export function StatePipeline({ currentState, allSatisfied, theme, tokens: t, mobile }: Props) {
  const stateIndex = STATES.indexOf(currentState);
  const colors = getStateStyle(currentState, theme);

  return (
    <div style={{ marginBottom: mobile ? 32 : 48 }}>
      <div style={{
        fontSize: 10, color: t.textFaint, letterSpacing: "0.15em",
        textTransform: "uppercase", marginBottom: 16, fontWeight: 600,
      }}>
        Event Lifecycle
      </div>
      <div style={{
        overflowX: mobile ? "auto" : undefined,
        WebkitOverflowScrolling: mobile ? "touch" : undefined,
        paddingBottom: mobile ? 8 : 0,
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 0,
          minWidth: mobile ? 500 : undefined,
        }}>
          {STATES.map((s, i) => {
            const isCurrent = s === currentState;
            const isPast = i < stateIndex;
            const isBlocked = s === "READY" && !allSatisfied && currentState === "SCHEDULED";

            return (
              <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                <div style={{
                  flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                  position: "relative",
                }}>
                  {i > 0 && (
                    <div style={{
                      position: "absolute", top: 14, right: "50%", width: "100%", height: 2,
                      background: isPast ? `${colors.accent}60` : t.pipelineConnectorOff,
                      transition: "background 0.5s ease",
                    }}/>
                  )}
                  <PipelineNode
                    isCurrent={isCurrent}
                    isPast={isPast}
                    isBlocked={isBlocked}
                    isLive={isCurrent && currentState === "LIVE"}
                    colors={colors}
                    tokens={t}
                  />
                  <span style={{
                    fontSize: mobile ? 9 : 10, letterSpacing: "0.05em", textAlign: "center",
                    color: isCurrent ? colors.text : isPast ? t.textMuted : t.textFaintest,
                    fontWeight: isCurrent ? 600 : 400,
                    transition: "color 0.5s ease", lineHeight: 1.3,
                  }}>
                    {LABEL_MAP[s]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PipelineNode({ isCurrent, isPast, isBlocked, isLive, colors, tokens: t }: {
  isCurrent: boolean; isPast: boolean; isBlocked: boolean; isLive: boolean;
  colors: StateStyle; tokens: ThemeTokens;
}) {
  return (
    <div style={{
      width: 28, height: 28, borderRadius: "50%", position: "relative", zIndex: 2,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: isCurrent ? colors.accent : isPast ? `${colors.accent}30` : t.pipelineNodeOff,
      border: `2px solid ${isCurrent ? colors.text : isPast ? colors.accent : isBlocked ? "#dc262650" : t.pipelineNodeBorder}`,
      transition: "all 0.5s ease",
      boxShadow: isCurrent ? `0 0 20px ${colors.accent}40` : "none",
    }}>
      {isPast && <CheckIcon />}
      {isBlocked && <span style={{ color: "#dc2626" }}><LockIcon /></span>}
      {isLive && <span style={{ animation: "pulse 1.5s infinite", color: "#fff" }}><LiveDotIcon /></span>}
    </div>
  );
}
