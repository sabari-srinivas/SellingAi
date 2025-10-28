// src/slides/styles/style9.bundle.tsx
import React from "react";

export const s9 = {
  tokens: {
    blue: "#4E84C4",
    blueDark: "#2F67A3",
    green: "#17803D",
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
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "24px",
  } as React.CSSProperties,

  header: {
    fontSize: "1.9rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginBottom: 20,
    lineHeight: 1.25,
  },

  hi: { color: "#4E84C4", fontWeight: 800 } as React.CSSProperties,

  row: {
    display: "flex",
    gap: 16,
    alignItems: "stretch",
    justifyContent: "space-between",
    flexWrap: "wrap" as const,
    width: "100%",
  } as React.CSSProperties,

  sectionBox: {
    flex: "1 1 0",
    minWidth: 280,
    borderRadius: 16,
    border: "1px solid #e5e7eb",
    background: "#F7FAFF",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    padding: "16px",
  } as React.CSSProperties,

  sectionTitle: {
    fontSize: "1.25rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginBottom: 8,
  },

  sectionText: {
    fontSize: "1rem",
    lineHeight: 1.6,
    color: "#1f2937",
  },

  subSection: { width: "100%", marginTop: 28 } as React.CSSProperties,

  subSectionText: {
    fontSize: "1.2rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginBottom: 12,
  },

  clientGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 16,
  } as React.CSSProperties,

  clientItem: {
    borderRadius: 16,
    border: "1px solid #e5e7eb",
    background: "#ffffff",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    padding: "16px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
  } as React.CSSProperties,

  clientName: {
    fontSize: "1.05rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginBottom: 8,
  },

  clientResult: {
    fontSize: "0.95rem",
    color: "#1f2937",
    lineHeight: 1.55,
    marginBottom: 8,
  },

  clientValue: {
    fontSize: "0.95rem",
    fontWeight: 800,
    color: "#17803D",
  },
};

// Lightweight presentational components
export const Slide9Container: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s9.container}>
    <div style={s9.shell}>{children}</div>
  </div>
);

export const SlideHeader: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <h2 style={s9.header}>{children}</h2>
);

export const HighlightText: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <span style={s9.hi}>{children}</span>
);

export const SectionBox: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s9.sectionBox}>{children}</div>
);

export const SectionTitle: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <h3 style={s9.sectionTitle}>{children}</h3>
);

export const SectionText: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <p style={s9.sectionText}>{children}</p>
);

export const Row: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s9.row}>{children}</div>
);

export const SubSection: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s9.subSection}>{children}</div>
);

export const SubSectionText: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <h4 style={s9.subSectionText}>{children}</h4>
);

export const ClientOutcomeBox: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s9.clientGrid}>{children}</div>
);

export const ClientItem: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s9.clientItem}>{children}</div>
);

export const ClientName: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <h5 style={s9.clientName}>{children}</h5>
);

export const ClientResult: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <p style={s9.clientResult}>{children}</p>
);

export const ClientValue: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <p style={s9.clientValue}>{children}</p>
);
