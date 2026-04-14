"use client";

import { ThemeTokens } from "@/lib/theme";

interface Props {
  message: string;
  type: "error" | "success" | "info";
  tokens: ThemeTokens;
  mobile?: boolean;
}

export function Notification({ message, type, tokens: t, mobile }: Props) {
  const bgMap = { error: t.notifErrorBg, success: t.notifSuccessBg, info: t.notifInfoBg };
  const borderMap = { error: t.notifErrorBorder, success: t.notifSuccessBorder, info: t.notifInfoBorder };
  const colorMap = { error: t.notifErrorText, success: t.notifSuccessText, info: t.notifInfoText };

  return (
    <div style={{
      position: "fixed", top: 20, right: mobile ? 12 : 20, left: mobile ? 12 : undefined,
      zIndex: 100,
      background: bgMap[type],
      border: `1px solid ${borderMap[type]}`,
      color: colorMap[type],
      padding: "12px 20px", borderRadius: 8, fontSize: mobile ? 12 : 13,
      animation: "slideIn 0.3s ease",
      backdropFilter: "blur(12px)",
    }}>
      {message}
    </div>
  );
}
