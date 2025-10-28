// src/slides/styles/style8.bundle.tsx
import React from "react";

export const s8 = {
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
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: 16,
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "80px",
  } as React.CSSProperties,

  header: {
    fontSize: "1.9rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginBottom: 12,
  },

  subText: {
    fontSize: "1rem",
    color: "#4b5563",
    lineHeight: 1.6,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: "1.2rem",
    fontWeight: 800,
    color: "#2F67A3",
    marginTop: 6,
    marginBottom: 8,
  },

  list: {
    margin: 0,
    paddingLeft: 22,
    marginBottom: 16,
    color: "#1f2937",
    lineHeight: 1.55,
  } as React.CSSProperties,

  listItem: {
    fontSize: "1rem",
    marginBottom: 6,
  },

  outcome: {
    fontSize: "1rem",
    color: "#1f2937",
    marginBottom: 10,
  },

  nextSteps: {
    fontSize: "1rem",
    color: "#1f2937",
  },

  // New additions
  engagementTitle: {
    marginTop: 28,
    fontSize: "1.25rem",
    fontWeight: 800,
    color: "#4E84C4",
    textAlign: "left" as const,
  },

  blueBox: {
    marginTop: 20,
    background: "#EAF3FF",
    border: "1px solid #D7E6F8",
    borderRadius: 14,
    padding: "16px",
    textAlign: "center" as const,
    color: "#2F67A3",
    fontWeight: 700,
    fontSize: "1rem",
  } as React.CSSProperties,
};

// Presentational wrappers
export const Slide8Container: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s8.container}>
    <div style={s8.shell}>{children}</div>
  </div>
);

export const SlideHeader: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <h2 style={s8.header}>{children}</h2>
);

export const SlideSubText: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <p style={s8.subText}>{children}</p>
);

export const SectionTitle: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <h3 style={s8.sectionTitle}>{children}</h3>
);

export const BulletList: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <ul style={s8.list}>{children}</ul>
);

export const BulletItem: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <li style={s8.listItem}>{children}</li>
);

export const OutcomeText: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <p style={s8.outcome}>{children}</p>
);

export const NextStepsText: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <p style={s8.nextSteps}>{children}</p>
);

// New
export const EngagementTitle: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <h3 style={s8.engagementTitle}>{children}</h3>
);

export const BlueBox: React.FC<React.PropsWithChildren<{}>> = ({ children }) => (
  <div style={s8.blueBox}>{children}</div>
);
