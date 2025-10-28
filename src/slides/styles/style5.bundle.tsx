// src/slides/styles/style5.bundle.tsx
import React from "react";

export const s5 = {
  tokens: {
    blue: "#4E84C4",
    orange: "#EA580C",
    text: "#1f2937",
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
    borderRadius: 16,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "90px",
  } as React.CSSProperties,

  title: {
    fontSize: "1.75rem",
    fontWeight: 700,
    marginBottom: 16,
  },

  accent: {
    color: "#EA580C",
    fontWeight: 800,
  } as React.CSSProperties,

  list: {
    paddingLeft: 20,
    marginTop: 8,
    marginBottom: 8,
    lineHeight: 1.6,
    fontSize: "1rem",
  } as React.CSSProperties,

  quote: {
    borderLeft: "4px solid #e5e7eb",
    paddingLeft: 12,
    fontStyle: "italic",
    color: "#374151",
    marginTop: 12,
  } as React.CSSProperties,

  subTitle: {
    marginTop: 16,
    fontWeight: 700,
    fontSize: "0.95rem",
  },

  miniList: {
    paddingLeft: 20,
    marginTop: 6,
    lineHeight: 1.5,
    fontSize: "0.95rem",
  } as React.CSSProperties,
};
