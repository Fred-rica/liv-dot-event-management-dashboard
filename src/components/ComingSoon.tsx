"use client";

import { useState, useEffect } from "react";
import { ClockIcon, ArrowLeftIcon } from "@/components/ui/Icons";
import { useBreakpoints } from "@/hooks/useMediaQuery";
import { FONT_SANS, FONT_MONO } from "@/lib/theme";

interface Props {
  title: string;
  description: string;
  onBack: () => void;
}

export function ComingSoon({ title, description, onBack }: Props) {
  const [mounted, setMounted] = useState(false);
  const { mobile } = useBreakpoints();
  useEffect(() => { setMounted(true); }, []);

  return (
    <div style={{
      minHeight: "100vh", background: "#0c0c0e", color: "#e4e4e7",
      fontFamily: FONT_MONO,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      {/* Ambient glow */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 60% 40% at 50% 40%, #5055d010 0%, transparent 70%)",
      }}/>

      <div style={{
        textAlign: "center", maxWidth: mobile ? 360 : 440, padding: mobile ? "0 16px" : "0 24px",
        opacity: mounted ? 1 : 0, transform: mounted ? "none" : "translateY(16px)",
        transition: "all 0.6s ease",
        position: "relative", zIndex: 1,
      }}>
        {/* Icon */}
        <div style={{
          width: mobile ? 48 : 64, height: mobile ? 48 : 64, borderRadius: mobile ? 12 : 16,
          background: "#5055d010", border: "1px solid #5055d025",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: mobile ? "0 auto 20px" : "0 auto 28px",
        }}>
          <ClockIcon size={mobile ? 22 : 28} style={{ color: "#5055d0" }} />
        </div>

        <div style={{
          fontSize: 10, color: "#5055d0", letterSpacing: "0.2em",
          textTransform: "uppercase", fontWeight: 700, marginBottom: mobile ? 8 : 12,
        }}>
          Coming Soon
        </div>

        <h1 style={{
          fontSize: mobile ? 22 : 28, fontWeight: 300, margin: mobile ? "0 0 8px" : "0 0 12px",
          fontFamily: FONT_SANS,
          letterSpacing: "-0.02em",
        }}>
          {title}
        </h1>

        <p style={{
          fontSize: mobile ? 12 : 13, color: "#52525b", lineHeight: 1.7, margin: mobile ? "0 0 28px" : "0 0 36px",
        }}>
          {description}
        </p>

        <button onClick={onBack} style={{
          background: "#ffffff08", border: "1px solid #ffffff12",
          color: "#a0a0a8", padding: mobile ? "12px 20px" : "10px 24px", borderRadius: 8,
          fontSize: 12, fontFamily: "inherit", cursor: "pointer",
          letterSpacing: "0.04em", transition: "all 0.2s",
          display: "inline-flex", alignItems: "center", gap: 8,
          minHeight: mobile ? 44 : undefined,
        }}
        onMouseEnter={(e) => { (e.currentTarget).style.background = "#ffffff14"; (e.currentTarget).style.color = "#e4e4e7"; }}
        onMouseLeave={(e) => { (e.currentTarget).style.background = "#ffffff08"; (e.currentTarget).style.color = "#a0a0a8"; }}
        >
          <ArrowLeftIcon size={14} />
          Back to Events
        </button>
      </div>

      {/* Footer */}
      <div style={{
        position: "absolute", bottom: mobile ? 16 : 24, left: 0, right: 0,
        textAlign: "center", fontSize: 11, color: "#27272a",
        letterSpacing: "0.1em",
      }}>
        LIV<span style={{ color: "#1a1a1e" }}>·</span>DOT
      </div>
    </div>
  );
}
