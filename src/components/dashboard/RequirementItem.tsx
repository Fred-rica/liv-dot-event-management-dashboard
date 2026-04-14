"use client";

import { Requirement } from "@/lib/types";
import { ThemeTokens } from "@/lib/theme";
import { CheckIcon, XIcon, REQUIREMENT_ICONS } from "@/components/ui/Icons";

interface Props {
  requirement: Requirement;
  onToggle: () => void;
  toggleable: boolean;
  tokens: ThemeTokens;
  mobile?: boolean;
}

export function RequirementItem({ requirement: req, onToggle, toggleable, tokens: t, mobile }: Props) {
  const IconComp = REQUIREMENT_ICONS[req.icon];
  const padding = mobile ? "12px 14px" : "14px 16px";
  const gap = mobile ? 10 : 14;
  const labelSize = mobile ? 12 : 13;
  const descSize = mobile ? 10 : 11;

  return (
    <div
      onClick={() => toggleable && onToggle()}
      style={{
        display: "flex", alignItems: "center", gap, padding, borderRadius: 8,
        background: req.satisfied ? t.reqSatisfiedBg : t.reqUnsatisfiedBg,
        border: `1px solid ${req.satisfied ? t.reqSatisfiedBorder : t.reqUnsatisfiedBorder}`,
        cursor: toggleable ? "pointer" : "default",
        transition: "all 0.25s ease",
        minHeight: 44,
      }}
      onMouseEnter={(e) => { if (toggleable) e.currentTarget.style.background = req.satisfied ? t.reqSatisfiedBgHover : t.reqUnsatisfiedBgHover; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = req.satisfied ? t.reqSatisfiedBg : t.reqUnsatisfiedBg; }}
    >
      <div style={{
        width: 28, height: 28, borderRadius: 6, flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: req.satisfied ? t.reqSatisfiedCheck : t.reqUnsatisfiedCheck,
        color: req.satisfied ? "#fff" : t.reqUnsatisfiedCheckIcon,
        transition: "all 0.3s ease",
      }}>
        {req.satisfied ? <CheckIcon /> : <XIcon />}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: labelSize, fontWeight: 500,
          color: req.satisfied ? t.reqSatisfiedLabel : t.reqUnsatisfiedLabel,
          textDecoration: req.satisfied ? "line-through" : "none",
          textDecorationColor: t.reqStrikeColor,
        }}>
          {req.label}
        </div>
        <div style={{ fontSize: descSize, color: t.textFaint, marginTop: 2 }}>
          {req.description}
        </div>
      </div>
      <div style={{ color: req.satisfied ? t.reqSatisfiedIcon : t.reqUnsatisfiedIcon, flexShrink: 0 }}>
        <IconComp />
      </div>
    </div>
  );
}
