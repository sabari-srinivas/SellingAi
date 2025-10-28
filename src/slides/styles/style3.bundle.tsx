// src/slides/styles/style3.bundle.tsx
import React from "react";

export const s3 = {
  tokens: {
    blue: "#4E84C4",
    blueLight: "#EAF3FF",
    blueBorder: "#D7E6F8",
    text: "#1f2937",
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
  },

  shell: {
    width: "min(1100px, 95vw)",
    borderRadius: "16px",
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "24px",
  },

  title: {
    fontSize: "1.75rem",
    fontWeight: 800,
    color: "#4E84C4",
    textAlign: "center" as const,
    marginBottom: "20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
  } as React.CSSProperties,

  leftCard: {
    border: "1px solid #D7E6F8",
    background: "#EAF3FF",
    borderRadius: "12px",
    padding: "12px 14px",
    transition: "background 150ms ease",
  },

  leftHeading: {
    color: "#4E84C4",
    fontWeight: 700,
    fontSize: "1.05rem",
    marginBottom: "6px",
  },

  leftText: {
    fontSize: "0.95rem",
    whiteSpace: "pre-line" as const,
  },

  rightHeader: {
    color: "#4E84C4",
    fontWeight: 800,
    fontSize: "1.2rem",
    marginBottom: "10px",
  },

  rightItem: {
    border: "1px solid #e5e7eb",
    background: "#ffffff",
    borderRadius: "12px",
    padding: "12px 14px",
    boxShadow: "0 1px 1px rgba(0,0,0,0.03)",
    marginBottom: "10px",
  },

  rightHeading: {
    color: "#4E84C4",
    fontWeight: 700,
    fontSize: "1rem",
    marginBottom: "4px",
  },

  rightText: {
    fontSize: "0.95rem",
  },
};
