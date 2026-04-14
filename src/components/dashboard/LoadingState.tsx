"use client";

import { useRouter } from "next/navigation";
import { FONT_MONO } from "@/lib/theme";

interface LoadingProps {
  variant: "loading";
}

interface NotFoundProps {
  variant: "not-found";
}

type Props = LoadingProps | NotFoundProps;

/** Full-page loading or not-found state for the event dashboard. */
export function DashboardPlaceholder({ variant }: Props) {
  const router = useRouter();

  return (
    <div style={{
      minHeight: "100vh", background: "#0c0c0e", color: "#52525b",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: FONT_MONO, fontSize: 13, gap: 16,
    }}>
      {variant === "loading" ? "Loading event..." : "Event not found"}
      {variant === "not-found" && (
        <button onClick={() => router.push("/")} style={{
          background: "#5055d0", color: "#fff", border: "none", padding: "8px 18px",
          borderRadius: 6, fontSize: 12, fontFamily: "inherit", cursor: "pointer",
        }}>
          Back to Events
        </button>
      )}
    </div>
  );
}
