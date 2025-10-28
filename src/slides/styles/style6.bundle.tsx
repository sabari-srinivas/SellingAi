// src/slides/styles/style6.bundle.tsx
import React from "react";

export const s6 = {
  tokens: {
    blue: "#4E84C4",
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
    borderRadius: 16,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "80px",
  } as React.CSSProperties,

  title: {
    fontSize: "1.75rem",
    fontWeight: 800,
    color: "#4E84C4",
    marginBottom: 18,
  },

  body: {
    fontSize: "1rem",
    lineHeight: 1.7,
    color: "#1f2937",
    display: "grid",
    gap: 14,
  } as React.CSSProperties,

  signature: {
    marginTop: 20,
  },

  sigName: {
    fontWeight: 800,
    fontSize: "1.05rem",
    color: "#1f2937",
  },

  sigTitle: {
    fontSize: "0.95rem",
    color: "#4b5563",
  },

  // Optional subtle quote styling (wrap important lines)
  quote: {
    borderLeft: "4px solid #e5e7eb",
    paddingLeft: 12,
    fontStyle: "italic",
    color: "#374151",
  } as React.CSSProperties,
};
