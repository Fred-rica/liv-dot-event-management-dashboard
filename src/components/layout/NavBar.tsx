"use client";

import { useRouter } from "next/navigation";
import { ThemeTokens, Theme } from "@/lib/theme";
import { SunIcon, MoonIcon } from "@/components/ui/Icons";

const NAV_LINKS = [
  { label: "Events", href: "/" },
  { label: "Analytics", href: "/analytics" },
  { label: "Team", href: "/team" },
  { label: "Settings", href: "/settings" },
];

interface Props {
  currentPath: string;
  theme: Theme;
  onToggleTheme: () => void;
  tokens: ThemeTokens;
  mobile?: boolean;
  tablet?: boolean;
}

export function NavBar({ currentPath, theme, onToggleTheme, tokens: t, mobile, tablet }: Props) {
  const router = useRouter();
  const navPadding = mobile ? "0 16px" : tablet ? "0 24px" : "0 32px";

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      borderBottom: `1px solid ${t.navBorder}`,
      backdropFilter: "blur(20px)", background: t.navBg,
      transition: "all 0.4s ease",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: navPadding,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        height: 64,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: mobile ? 16 : 32 }}>
          {/* Logo */}
          <div
            style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
            onClick={() => router.push("/")}
          >
            <div style={{
              width: 8, height: 8, background: t.navAccent, borderRadius: "50%",
              boxShadow: `0 0 12px ${t.navAccent}60`,
            }}/>
            <span style={{
              fontSize: 14, fontWeight: 600, letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}>
              LIV<span style={{ color: t.dotSep }}>·</span>DOT
            </span>
          </div>

          {/* Nav links (hidden on mobile) */}
          {!mobile && (
            <div style={{ display: "flex", gap: tablet ? 16 : 24 }}>
              {NAV_LINKS.map((link) => (
                <span
                  key={link.label}
                  onClick={() => router.push(link.href)}
                  style={{
                    fontSize: 12,
                    color: link.href === currentPath ? t.navLinkActive : t.navLinkInactive,
                    cursor: "pointer", letterSpacing: "0.04em",
                    borderBottom: link.href === currentPath ? `1px solid ${t.navAccent}` : "1px solid transparent",
                    paddingBottom: 2, transition: "color 0.2s",
                  }}
                >
                  {link.label}
                </span>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Theme toggle */}
          <button
            onClick={onToggleTheme}
            style={{
              background: t.btnBg, border: `1px solid ${t.btnBorder}`, color: t.btnText,
              padding: "7px 9px", borderRadius: 6, cursor: "pointer",
              fontFamily: "inherit", transition: "all 0.3s ease",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = t.btnHoverBg; e.currentTarget.style.color = t.btnHoverText; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = t.btnBg; e.currentTarget.style.color = t.btnText; }}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* New Event button */}
          <button style={{
            background: t.navAccent, color: "#fff", border: "none",
            padding: "8px 18px", borderRadius: 6, fontSize: 12,
            fontFamily: "inherit", fontWeight: 600, cursor: "pointer",
            letterSpacing: "0.03em", display: "flex", alignItems: "center", gap: 6,
            transition: "filter 0.2s",
          }}
          onMouseEnter={(e) => { (e.target as HTMLElement).style.filter = "brightness(1.2)"; }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.filter = "none"; }}
          >
            <span style={{ fontSize: 16, fontWeight: 300 }}>+</span>
            {!mobile && " New Event"}
          </button>

          {/* Avatar */}
          <div style={{
            width: 32, height: 32, borderRadius: "50%",
            background: t.avatarBg, border: `1px solid ${t.avatarBorder}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 600, color: t.avatarText,
          }}>
            A
          </div>
        </div>
      </div>
    </nav>
  );
}
