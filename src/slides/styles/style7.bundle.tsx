// src/slides/styles/style7.bundle.tsx
import React from "react";

export const s7 = {
  tokens: {
    blue: "#4E84C4",
    blueDark: "#2F67A3",
    text: "#1f2937",
    subtext: "#4b5563",
    border: "#e5e7eb",
    bg: "#ffffff",
    panel: "#F7FAFF",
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
    borderRadius: 16,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "130px",
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
  } as React.CSSProperties,

  sectionTitle: {
    fontSize: "1.9rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginBottom: 20,
    textAlign: "center" as const,
  },

  stagesRow: {
    width: "100%",
    display: "flex",
    gap: 16,
    alignItems: "stretch",
    justifyContent: "space-between",
    flexWrap: "wrap" as const, // allows wrap on smaller widths
  } as React.CSSProperties,

  stageBox: {
    flex: "1 1 0",
    minWidth: 260,
    borderRadius: 16,
    border: "1px solid #e5e7eb",
    background: "#F7FAFF",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    padding: "16px",
    textAlign: "center" as const,
  } as React.CSSProperties,

  stageTitle: {
    fontSize: "1.25rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginBottom: 8,
  },

  stageText: {
    fontSize: "1rem",
    lineHeight: 1.55,
    color: "#1f2937",
    marginBottom: 10,
  },

  clientText: {
    fontSize: "0.95rem",
    fontWeight: 700,
    color: "#111827",
    fontStyle: "italic",
  },

  dividerRow: {
    width: "100%",
    marginTop: 20,
    paddingTop: 14,
    borderTop: "1px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  } as React.CSSProperties,

  dividerText: {
    fontSize: "1rem",
    fontWeight: 700,
    color: "#2F67A3",
  },
};

// Tiny presentational wrappers (so your content file stays clean)
export const Slide7Container: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s7.container}>
    <div style={s7.shell}>{children}</div>
  </div>
);

export const SectionTitle: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <h2 style={s7.sectionTitle}>{children}</h2>
);

export const StagesRow: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s7.stagesRow}>{children}</div>
);

export const StageBox: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s7.stageBox}>{children}</div>
);

export const StageTitle: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <h3 style={s7.stageTitle}>{children}</h3>
);

export const StageText: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <p style={s7.stageText}>{children}</p>
);

export const ClientText: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <p style={s7.clientText}>{children}</p>
);

export const RapidBuildBox: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s7.dividerRow}>{children}</div>
);

export const RapidBuildText: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <p style={s7.dividerText}>{children}</p>
);
