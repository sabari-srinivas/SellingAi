import React from "react";

export const tokens = {
  blue: "#4E84C4",
  blueLight: "#EAF3FF",
  blueBorder: "#D7E6F8",
  text: "#1f2937",
  bg: "#ffffff",
  font: "'Nunito Sans', sans-serif",
};

export const layout = {
  container: {
    height: "100vh",
    background: tokens.bg,
    fontFamily: tokens.font,
    color: "#1f2937",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "24px",
  } as React.CSSProperties,

  shell: {
    width: "min(1100px, 95vw)",
    borderRadius: 16,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "24px",
    minHeight: "80vh",
  } as React.CSSProperties,

  // IMPORTANT: position: relative so absolute children (heading) anchor correctly
  canvas: {
    position: "relative",
    height: "70vh",
    background: tokens.bg,
    fontFamily: tokens.font,
  } as React.CSSProperties,

  // Top-left heading
  titleTopLeft: {
    position: "absolute" as const,
    top: 16,
    left: 16,
    fontWeight: 800,
    fontSize: "1.75rem",
    color: tokens.blue,
    zIndex: 5,
    userSelect: "none" as const,
    pointerEvents: "none" as const,
  },

  // Banner with soft edges
  bannerBox: (w: number, h: number): React.CSSProperties => ({
    width: w,
    height: h,
    borderRadius: 16,
    border: `2px solid ${tokens.blue}`,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }),

  bannerInner: {
    width: "92%",
    height: "70%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
    fontWeight: 700,
    fontSize: "1.15rem",
    color: tokens.blue,
  } as React.CSSProperties,

  divider: { width: 2, alignSelf: "stretch", background: tokens.blue },

  // Generic node shells with explicit size (so labels render)
  nodeClear: (w: number, h: number): React.CSSProperties => ({
    width: w,
    height: h,
    background: "transparent",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }),

  // Straight line (content inside a sized node)
  longLine: (w: number) => (
    <div style={{ width: w, height: 0, borderTop: `2px solid ${tokens.blue}` }} />
  ),

  // The 3 custom dots
  dot: (
    <div
      style={{
        width: 16,
        height: 16,
        borderRadius: 9999,
        background: tokens.blue,
        boxShadow: "0 0 0 4px rgba(78,132,196,0.18)",
      }}
    />
  ),

  // Stage headings
  stageHeading: {
    fontWeight: 700,
    fontSize: "1.05rem",
    color: tokens.blue,
    textAlign: "center" as const,
  },

  // Soft-edged description boxes with minimal color
  descCard: {
    width: 300,
    padding: 16,
    borderRadius: 16,
    background: tokens.blueLight,
    border: `1px solid ${tokens.blueBorder}`,
    color: tokens.text,
    lineHeight: 1.5,
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
  } as React.CSSProperties,
};

export const Banner = ({ left, right }: { left: string; right: string }) => (
  <div style={layout.bannerInner}>
    <div>{left}</div>
    <div style={layout.divider} />
    <div>{right}</div>
  </div>
);
