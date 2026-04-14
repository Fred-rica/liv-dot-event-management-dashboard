import { EventState } from "./types";

export type Theme = "dark" | "light";

// ── State accent colors ────────────────────────────────────────────

export interface StateStyle {
  label: string;
  bg: string;
  text: string;
  accent: string;
  border: string;
  dot: string;
}

const STATE_STYLES_DARK: Record<EventState, StateStyle> = {
  DRAFT:     { label: "Draft",     bg: "#2a2a2e", text: "#a0a0a8", accent: "#6e6e78", border: "#3f3f4640", dot: "#6e6e78" },
  SCHEDULED: { label: "Scheduled", bg: "#1a1a2e", text: "#7c83ff", accent: "#5055d0", border: "#5055d030", dot: "#5055d0" },
  READY:     { label: "Ready for Streaming", bg: "#0a2a1a", text: "#34d399", accent: "#059669", border: "#05966925", dot: "#059669" },
  LIVE:      { label: "Live",      bg: "#2a0a0a", text: "#ff4444", accent: "#dc2626", border: "#dc262630", dot: "#dc2626" },
  COMPLETED: { label: "Completed", bg: "#1a1a1e", text: "#a0a0a8", accent: "#6e6e78", border: "#3f3f4625", dot: "#52525b" },
  REPLAY:    { label: "Replay Available", bg: "#1e1a2e", text: "#c084fc", accent: "#9333ea", border: "#9333ea25", dot: "#9333ea" },
};

const STATE_STYLES_LIGHT: Record<EventState, StateStyle> = {
  DRAFT:     { label: "Draft",     bg: "#f4f4f5", text: "#52525b", accent: "#a1a1aa", border: "#d4d4d8", dot: "#a1a1aa" },
  SCHEDULED: { label: "Scheduled", bg: "#eef2ff", text: "#4338ca", accent: "#6366f1", border: "#c7d2fe", dot: "#6366f1" },
  READY:     { label: "Ready for Streaming", bg: "#ecfdf5", text: "#047857", accent: "#10b981", border: "#a7f3d0", dot: "#10b981" },
  LIVE:      { label: "Live",      bg: "#fef2f2", text: "#dc2626", accent: "#ef4444", border: "#fecaca", dot: "#ef4444" },
  COMPLETED: { label: "Completed", bg: "#f4f4f5", text: "#52525b", accent: "#a1a1aa", border: "#d4d4d8", dot: "#a1a1aa" },
  REPLAY:    { label: "Replay Available", bg: "#faf5ff", text: "#7c3aed", accent: "#a855f7", border: "#e9d5ff", dot: "#a855f7" },
};

export function getStateStyle(state: EventState, theme: Theme): StateStyle {
  return theme === "dark" ? STATE_STYLES_DARK[state] : STATE_STYLES_LIGHT[state];
}

/** Short badge label for overview cards. */
export function getStateBadgeLabel(state: EventState): string {
  const SHORT: Record<EventState, string> = {
    DRAFT: "Draft", SCHEDULED: "Scheduled", READY: "Ready",
    LIVE: "Live", COMPLETED: "Completed", REPLAY: "Replay",
  };
  return SHORT[state];
}

// ── Theme tokens ───────────────────────────────────────────────────

export interface ThemeTokens {
  // Page
  pageBg: string;
  text: string;
  textMuted: string;
  textFaint: string;
  textFaintest: string;
  textHover: string;

  // Navigation
  navBg: string;
  navBorder: string;
  navLinkActive: string;
  navLinkInactive: string;
  navAccent: string;
  dotSep: string;
  avatarBg: string;
  avatarBorder: string;
  avatarText: string;

  // Badge
  badgeTextOnAccent: string;

  // Cards
  cardBg: string;
  cardBgHover: string;
  cardBorder: string;
  cardBorderHover: string;

  // Stats
  statBg: string;
  statBorder: string;

  // Filters
  filterActiveBg: string;
  filterActiveBorder: string;
  filterActiveText: string;
  filterInactiveText: string;
  filterHoverText: string;
  filterCountBg: string;
  filterCountActive: string;
  filterCountInactive: string;

  // Search
  searchBg: string;
  searchBorder: string;
  searchIcon: string;
  searchText: string;

  // Progress / Readiness
  progressTrack: string;
  readinessGood: string;
  readinessWarn: string;
  readinessBarGood: string;
  readinessBarWarn: string;

  // Requirement items
  reqSatisfiedBg: string;
  reqSatisfiedBgHover: string;
  reqSatisfiedBorder: string;
  reqSatisfiedCheck: string;
  reqSatisfiedLabel: string;
  reqSatisfiedIcon: string;
  reqUnsatisfiedBg: string;
  reqUnsatisfiedBgHover: string;
  reqUnsatisfiedBorder: string;
  reqUnsatisfiedCheck: string;
  reqUnsatisfiedCheckIcon: string;
  reqUnsatisfiedLabel: string;
  reqUnsatisfiedIcon: string;
  reqStrikeColor: string;

  // Blocking / Notifications
  blockedBg: string;
  blockedBorder: string;
  blockedText: string;
  notifErrorBg: string;
  notifErrorBorder: string;
  notifErrorText: string;
  notifSuccessBg: string;
  notifSuccessBorder: string;
  notifSuccessText: string;
  notifInfoBg: string;
  notifInfoBorder: string;
  notifInfoText: string;

  // Status pills
  allClearBg: string;
  allClearBorder: string;
  allClearText: string;
  blockingBg: string;
  blockingBorder: string;
  blockingText: string;

  // Buttons
  btnBg: string;
  btnBorder: string;
  btnHoverBg: string;
  btnText: string;
  btnHoverText: string;
  disabledBg: string;
  disabledText: string;

  // Footer
  footerBorder: string;
  footerText: string;
  footerSep: string;

  // Pipeline
  pipelineConnectorOff: string;
  pipelineNodeOff: string;
  pipelineNodeBorder: string;

  // Misc
  gridLine: string;
  gridOpacity: number;
  glow: string;
  scrollThumb: string;
  chevronDefault: string;
  chevronHover: string;
  replayCompleteBg: string;
  replayCompleteBorder: string;
  replayCompleteText: string;
}

const DARK_TOKENS: ThemeTokens = {
  pageBg: "#0c0c0e",
  text: "#e4e4e7",
  textMuted: "#52525b",
  textFaint: "#3f3f46",
  textFaintest: "#3f3f46",
  textHover: "#fff",

  navBg: "#0c0c0e90",
  navBorder: "#ffffff08",
  navLinkActive: "#e4e4e7",
  navLinkInactive: "#52525b",
  navAccent: "#5055d0",
  dotSep: "#3f3f46",
  avatarBg: "linear-gradient(135deg, #5055d040, #9333ea40)",
  avatarBorder: "#ffffff15",
  avatarText: "#a0a0a8",

  badgeTextOnAccent: "#0c0c0e",

  cardBg: "#ffffff02",
  cardBgHover: "#ffffff06",
  cardBorder: "#ffffff06",
  cardBorderHover: "#ffffff12",

  statBg: "#ffffff03",
  statBorder: "#ffffff08",

  filterActiveBg: "#ffffff10",
  filterActiveBorder: "#ffffff15",
  filterActiveText: "#e4e4e7",
  filterInactiveText: "#52525b",
  filterHoverText: "#a0a0a8",
  filterCountBg: "#ffffff08",
  filterCountActive: "#a0a0a8",
  filterCountInactive: "#3f3f46",

  searchBg: "#ffffff04",
  searchBorder: "#ffffff08",
  searchIcon: "#52525b",
  searchText: "#3f3f46",

  progressTrack: "#ffffff08",
  readinessGood: "#34d399",
  readinessWarn: "#f59e0b",
  readinessBarGood: "#059669",
  readinessBarWarn: "#f59e0b",

  reqSatisfiedBg: "#05966908",
  reqSatisfiedBgHover: "#05966912",
  reqSatisfiedBorder: "#05966920",
  reqSatisfiedCheck: "#059669",
  reqSatisfiedLabel: "#a1a1aa",
  reqSatisfiedIcon: "#059669",
  reqUnsatisfiedBg: "#ffffff04",
  reqUnsatisfiedBgHover: "#ffffff0a",
  reqUnsatisfiedBorder: "#dc262650",
  reqUnsatisfiedCheck: "#27272a",
  reqUnsatisfiedCheckIcon: "#52525b",
  reqUnsatisfiedLabel: "#e4e4e7",
  reqUnsatisfiedIcon: "#3f3f46",
  reqStrikeColor: "#52525b",

  blockedBg: "#dc262610",
  blockedBorder: "#dc262625",
  blockedText: "#fca5a5",
  notifErrorBg: "#dc262620",
  notifErrorBorder: "#dc262660",
  notifErrorText: "#fca5a5",
  notifSuccessBg: "#05966920",
  notifSuccessBorder: "#05966960",
  notifSuccessText: "#6ee7b7",
  notifInfoBg: "#3b82f620",
  notifInfoBorder: "#3b82f660",
  notifInfoText: "#93c5fd",

  allClearBg: "#05966915",
  allClearBorder: "#05966930",
  allClearText: "#34d399",
  blockingBg: "#f59e0b15",
  blockingBorder: "#f59e0b30",
  blockingText: "#fbbf24",

  btnBg: "#ffffff08",
  btnBorder: "#ffffff12",
  btnHoverBg: "#ffffff14",
  btnText: "#71717a",
  btnHoverText: "#a0a0a8",
  disabledBg: "#27272a",
  disabledText: "#52525b",

  footerBorder: "#ffffff08",
  footerText: "#3f3f46",
  footerSep: "#27272a",

  pipelineConnectorOff: "#ffffff0a",
  pipelineNodeOff: "#18181b",
  pipelineNodeBorder: "#27272a",

  gridLine: "#fff",
  gridOpacity: 0.03,
  glow: "#5055d008",
  scrollThumb: "#27272a",
  chevronDefault: "#27272a",
  chevronHover: "#71717a",
  replayCompleteBg: "#9333ea10",
  replayCompleteBorder: "#9333ea25",
  replayCompleteText: "#9333ea",
};

const LIGHT_TOKENS: ThemeTokens = {
  pageBg: "#f8f9fa",
  text: "#18181b",
  textMuted: "#71717a",
  textFaint: "#a1a1aa",
  textFaintest: "#d4d4d8",
  textHover: "#000",

  navBg: "#ffffffd0",
  navBorder: "#e4e4e7",
  navLinkActive: "#18181b",
  navLinkInactive: "#a1a1aa",
  navAccent: "#6366f1",
  dotSep: "#d4d4d8",
  avatarBg: "linear-gradient(135deg, #6366f120, #a855f720)",
  avatarBorder: "#e4e4e7",
  avatarText: "#71717a",

  badgeTextOnAccent: "#ffffff",

  cardBg: "#ffffff",
  cardBgHover: "#f9fafb",
  cardBorder: "#e4e4e7",
  cardBorderHover: "#d4d4d8",

  statBg: "#ffffff",
  statBorder: "#e4e4e7",

  filterActiveBg: "#18181b08",
  filterActiveBorder: "#e4e4e7",
  filterActiveText: "#18181b",
  filterInactiveText: "#a1a1aa",
  filterHoverText: "#71717a",
  filterCountBg: "#f4f4f5",
  filterCountActive: "#71717a",
  filterCountInactive: "#d4d4d8",

  searchBg: "#ffffff",
  searchBorder: "#e4e4e7",
  searchIcon: "#a1a1aa",
  searchText: "#a1a1aa",

  progressTrack: "#e4e4e7",
  readinessGood: "#047857",
  readinessWarn: "#b45309",
  readinessBarGood: "#10b981",
  readinessBarWarn: "#f59e0b",

  reqSatisfiedBg: "#ecfdf5",
  reqSatisfiedBgHover: "#d1fae5",
  reqSatisfiedBorder: "#a7f3d0",
  reqSatisfiedCheck: "#059669",
  reqSatisfiedLabel: "#6b7280",
  reqSatisfiedIcon: "#059669",
  reqUnsatisfiedBg: "#ffffff",
  reqUnsatisfiedBgHover: "#fef2f2",
  reqUnsatisfiedBorder: "#fca5a5",
  reqUnsatisfiedCheck: "#fee2e2",
  reqUnsatisfiedCheckIcon: "#ef4444",
  reqUnsatisfiedLabel: "#18181b",
  reqUnsatisfiedIcon: "#a1a1aa",
  reqStrikeColor: "#d4d4d8",

  blockedBg: "#fef2f2",
  blockedBorder: "#fecaca",
  blockedText: "#b91c1c",
  notifErrorBg: "#fef2f2",
  notifErrorBorder: "#fecaca",
  notifErrorText: "#b91c1c",
  notifSuccessBg: "#ecfdf5",
  notifSuccessBorder: "#a7f3d0",
  notifSuccessText: "#047857",
  notifInfoBg: "#eff6ff",
  notifInfoBorder: "#bfdbfe",
  notifInfoText: "#1d4ed8",

  allClearBg: "#ecfdf5",
  allClearBorder: "#a7f3d0",
  allClearText: "#047857",
  blockingBg: "#fffbeb",
  blockingBorder: "#fde68a",
  blockingText: "#b45309",

  btnBg: "#ffffff",
  btnBorder: "#e4e4e7",
  btnHoverBg: "#f4f4f5",
  btnText: "#71717a",
  btnHoverText: "#52525b",
  disabledBg: "#e4e4e7",
  disabledText: "#a1a1aa",

  footerBorder: "#e4e4e7",
  footerText: "#a1a1aa",
  footerSep: "#d4d4d8",

  pipelineConnectorOff: "#e4e4e7",
  pipelineNodeOff: "#f4f4f5",
  pipelineNodeBorder: "#d4d4d8",

  gridLine: "#000",
  gridOpacity: 0.03,
  glow: "#6366f108",
  scrollThumb: "#d4d4d8",
  chevronDefault: "#d4d4d8",
  chevronHover: "#71717a",
  replayCompleteBg: "#faf5ff",
  replayCompleteBorder: "#e9d5ff",
  replayCompleteText: "#7c3aed",
};

export function getTokens(theme: Theme): ThemeTokens {
  return theme === "dark" ? DARK_TOKENS : LIGHT_TOKENS;
}

// ── Font stacks ────────────────────────────────────────────────────

export const FONT_SANS = "'Instrument Sans', 'Helvetica Neue', sans-serif";
export const FONT_MONO = "'JetBrains Mono', 'SF Mono', 'Fira Code', monospace";
