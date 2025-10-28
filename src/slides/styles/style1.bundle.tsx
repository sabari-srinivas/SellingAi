// src/slides/styles/style1.bundle.tsx
export const style1 = {
  container: {
    height: "100vh",
    background: "#ffffff",
    fontFamily: "'Nunito Sans', sans-serif",
    color: "#1f2937",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "40px",
  },
  shell: {
    width: "min(1100px, 95vw)",
    borderRadius: 16,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    boxShadow: "0 4px 18px rgba(0,0,0,0.06)",
    padding: "24px",
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center' as const,
    minHeight: '80vh',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 700,
    color: '#4E84C4', // heading color
  },
  subtitle: {
    marginTop: '1rem',
    fontSize: '1.25rem',
    fontWeight: 400,
    color: '#555',
  },
};
