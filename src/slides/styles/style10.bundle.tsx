// src/slides/styles/style10v2.bundle.tsx
import React from "react";

export const s10v2 = {
  tokens: {
    blue: "#4E84C4",
    blueDark: "#2F67A3",
    blueLight: "#EAF3FF",
    blueBorder: "#D7E6F8",
    text: "#1f2937",
    subtext: "#4b5563",
    border: "#e5e7eb",
    bg: "#ffffff",
    font: "'Nunito Sans', sans-serif",
  },

  container: {
    height: "100vh",
    background: "#ffffff",
    fontFamily: "'Nunito Sans', sans-serif",
    color: "#1f2937",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "24px",
  } as React.CSSProperties,

  shell: {
    width: "min(1100px, 95vw)",
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "50px",
  } as React.CSSProperties,

  headerRow: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 12,
  } as React.CSSProperties,

  h2: {
    fontSize: "1.9rem",
    fontWeight: 800,
    color: "#2F67A3",
    lineHeight: 1.22,
  },

  duration: {
    fontSize: "0.95rem",
    fontWeight: 800,
    color: "#2F67A3",
    background: "#EAF3FF",
    border: "1px solid #D7E6F8",
    padding: "6px 10px",
    borderRadius: 999,
    whiteSpace: "nowrap" as const,
  },

  section: {
    marginTop: 14,
  },

  h3: {
    fontSize: "1.1rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginTop: 10,
    marginBottom: 6,
  },

  p: {
    fontSize: "1rem",
    lineHeight: 1.6,
    color: "#1f2937",
  },

  // Challenges grid
  challengesRow: {
    marginTop: 18,
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 14,
  } as React.CSSProperties,

  challengeCard: {
    borderRadius: 16,
    border: "1px solid #e5e7eb",
    background: "#ffffff",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    padding: "16px",
    textAlign: "center" as const,
  } as React.CSSProperties,

  h4: {
    fontSize: "1rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginBottom: 6,
  },

  challengeText: {
    fontSize: "0.98rem",
    color: "#1f2937",
  },

  footer: {
    marginTop: 24,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  } as React.CSSProperties,

  footerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  } as React.CSSProperties,

  logo: {
    height: 36,
    objectFit: "contain" as const,
  },

  footerRight: {
    fontSize: "0.95rem",
    color: "#4b5563",
    fontWeight: 700,
  },
};

// Tiny wrappers to keep content file tidy
export const Slide10Container: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s10v2.container}>
    <div style={s10v2.shell}>{children}</div>
  </div>
);
