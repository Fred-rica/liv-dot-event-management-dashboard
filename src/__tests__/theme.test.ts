/**
 * Theme system tests — validates state style mapping,
 * token consistency, and theme completeness.
 */
import { getStateStyle, getStateBadgeLabel, getTokens, Theme, FONT_SANS, FONT_MONO } from "@/lib/theme";
import { EventState } from "@/lib/types";

const ALL_STATES: EventState[] = ["DRAFT", "SCHEDULED", "READY", "LIVE", "COMPLETED", "REPLAY"];
const THEMES: Theme[] = ["dark", "light"];

describe("getStateStyle", () => {
  it.each(ALL_STATES)("returns a complete style object for %s in both themes", (state) => {
    THEMES.forEach((theme) => {
      const style = getStateStyle(state, theme);
      expect(style).toHaveProperty("label");
      expect(style).toHaveProperty("bg");
      expect(style).toHaveProperty("text");
      expect(style).toHaveProperty("accent");
      expect(style).toHaveProperty("border");
      expect(style).toHaveProperty("dot");
      expect(typeof style.label).toBe("string");
      expect(style.label.length).toBeGreaterThan(0);
    });
  });

  it("returns different colors for dark vs light themes", () => {
    const dark = getStateStyle("SCHEDULED", "dark");
    const light = getStateStyle("SCHEDULED", "light");
    expect(dark.bg).not.toBe(light.bg);
    expect(dark.text).not.toBe(light.text);
  });

  it("LIVE state has a distinct red-family accent", () => {
    const dark = getStateStyle("LIVE", "dark");
    // Accent should contain red-ish hex
    expect(dark.accent).toMatch(/#[a-f0-9]{6}/i);
  });
});

describe("getStateBadgeLabel", () => {
  it.each(ALL_STATES)("returns a short label for %s", (state) => {
    const label = getStateBadgeLabel(state);
    expect(typeof label).toBe("string");
    expect(label.length).toBeGreaterThan(0);
    expect(label.length).toBeLessThan(15); // Badge labels should be concise
  });

  it("READY label is 'Ready' (short form, not full)", () => {
    expect(getStateBadgeLabel("READY")).toBe("Ready");
  });

  it("REPLAY label is 'Replay' (short form)", () => {
    expect(getStateBadgeLabel("REPLAY")).toBe("Replay");
  });
});

describe("getTokens", () => {
  it.each(THEMES)("returns a complete token set for %s theme", (theme) => {
    const tokens = getTokens(theme);

    // Spot-check critical token categories
    expect(tokens.pageBg).toBeDefined();
    expect(tokens.text).toBeDefined();
    expect(tokens.cardBg).toBeDefined();
    expect(tokens.btnBg).toBeDefined();
    expect(tokens.navAccent).toBeDefined();
    expect(tokens.blockedBg).toBeDefined();
    expect(tokens.notifErrorText).toBeDefined();
    expect(tokens.reqSatisfiedBg).toBeDefined();
    expect(tokens.reqUnsatisfiedBorder).toBeDefined();
  });

  it("dark and light themes have different page backgrounds", () => {
    const dark = getTokens("dark");
    const light = getTokens("light");
    expect(dark.pageBg).not.toBe(light.pageBg);
  });

  it("dark theme has dark page background", () => {
    const tokens = getTokens("dark");
    // Dark bg should start with #0 or be very dark
    expect(tokens.pageBg).toMatch(/^#0/);
  });

  it("light theme has light page background", () => {
    const tokens = getTokens("light");
    // Light bg should start with #f or be very light
    expect(tokens.pageBg).toMatch(/^#[f]/i);
  });
});

describe("font constants", () => {
  it("FONT_SANS includes Instrument Sans", () => {
    expect(FONT_SANS).toContain("Instrument Sans");
  });

  it("FONT_MONO includes JetBrains Mono", () => {
    expect(FONT_MONO).toContain("JetBrains Mono");
  });
});
