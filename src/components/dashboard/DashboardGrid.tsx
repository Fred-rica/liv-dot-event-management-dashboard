"use client";

import { ReactNode } from "react";

interface Props {
  tablet?: boolean;
  children: ReactNode;
}

/** Two-column (desktop) or single-column (tablet/mobile) grid for the dashboard body. */
export function DashboardGrid({ tablet, children }: Props) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: tablet ? "1fr" : "1fr 1fr",
      gap: 20,
    }}>
      {children}
    </div>
  );
}
