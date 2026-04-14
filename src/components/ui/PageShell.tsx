"use client";

import { ReactNode } from "react";
import { ThemeTokens, FONT_MONO } from "@/lib/theme";

interface Props {
  tokens: ThemeTokens;
  children: ReactNode;
}

/** Root page wrapper with background, grid texture, and ambient glow. */
export function PageShell({ tokens: tk, children }: Props) {
  return (
    <div style={{
      minHeight: "100vh", background: tk.pageBg, color: tk.text,
      fontFamily: FONT_MONO,
      position: "relative", overflow: "hidden",
      transition: "background 0.4s ease, color 0.4s ease",
    }}>
      {/* Grid texture */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", opacity: tk.gridOpacity,
        backgroundImage: `
          linear-gradient(${tk.gridLine} 1px, transparent 1px),
          linear-gradient(90deg, ${tk.gridLine} 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}/>

      {/* Ambient glow */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, height: "40vh", pointerEvents: "none",
        background: `radial-gradient(ellipse 60% 50% at 30% 0%, ${tk.glow} 0%, transparent 70%)`,
      }}/>

      {children}
    </div>
  );
}
