"use client";

interface Props {
  label: string;
  borderColor: string;
  textColor: string;
  sepColor: string;
  mobile?: boolean;
}

export function Footer({ label, borderColor, textColor, sepColor, mobile }: Props) {
  return (
    <div style={{
      marginTop: mobile ? 40 : 60, paddingTop: 20,
      borderTop: `1px solid ${borderColor}`,
      display: "flex",
      flexDirection: mobile ? "column" : "row",
      justifyContent: mobile ? "center" : "space-between",
      alignItems: "center",
      gap: mobile ? 6 : 0,
      fontSize: 11, color: textColor,
    }}>
      <span style={{ letterSpacing: "0.1em" }}>
        LIV<span style={{ color: sepColor }}>·</span>DOT
      </span>
      <span>{label}</span>
    </div>
  );
}
