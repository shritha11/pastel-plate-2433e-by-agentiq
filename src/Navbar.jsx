import React from 'react';

const C = {
  bg: "#fdf6f0",
  text: "#333333",
  textMuted: "rgba(51,51,51,0.6)",
  primary: "#f7c8c2",
  secondary: "#a8d5ba",
  btnR: "50px",
  btnShadow: "0 4px 16px rgba(247,200,194,0.3)",
};

export default function Navbar() {
  const [hoveredLink, setHoveredLink] = React.useState(null);

  const navLinks = ["Features", "Pricing", "About"];

  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 80px",
        height: "68px",
        background: C.bg,
      }}
    >
      <div
        style={{
          fontSize: "20px",
          fontWeight: 800,
          color: C.text,
          background: `linear-gradient(135deg, ${C.primary}, ${C.secondary})`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Pastel Plate
      </div>
      <div style={{ display: "flex", gap: "32px" }}>
        {navLinks.map((link) => (
          <a
            key={link}
            onMouseEnter={() => setHoveredLink(link)}
            onMouseLeave={() => setHoveredLink(null)}
            style={{
              fontSize: "14px",
              cursor: "pointer",
              textDecoration: "none",
              color: hoveredLink === link ? C.text : C.textMuted,
              transition: "color 0.3s ease",
            }}
          >
            {link}
          </a>
        ))}
      </div>
      <button
        style={{
          background: `linear-gradient(135deg, ${C.primary}, ${C.secondary})`,
          padding: "9px 22px",
          borderRadius: C.btnR,
          border: "none",
          color: "#fff",
          fontSize: "13px",
          fontWeight: 600,
          cursor: "pointer",
          boxShadow: C.btnShadow,
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.target.style.opacity = 0.9;
          e.target.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          e.target.style.opacity = 1;
          e.target.style.transform = "translateY(0)";
        }}
      >
        Get Started
      </button>
    </div>
  );
}