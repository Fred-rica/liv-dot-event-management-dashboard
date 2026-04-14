"use client";

import { CSSProperties, ReactNode } from "react";

interface Props {
  mounted: boolean;
  delay?: string;
  direction?: "up" | "down";
  children: ReactNode;
  style?: CSSProperties;
}

/** Wrapper that fades/slides children in when mounted becomes true. */
export function FadeIn({ mounted, delay = "0s", direction = "up", children, style }: Props) {
  const offset = direction === "up" ? "translateY(12px)" : "translateY(-10px)";
  return (
    <div style={{
      opacity: mounted ? 1 : 0,
      transform: mounted ? "none" : offset,
      transition: `all 0.6s ease ${delay}`,
      ...style,
    }}>
      {children}
    </div>
  );
}
