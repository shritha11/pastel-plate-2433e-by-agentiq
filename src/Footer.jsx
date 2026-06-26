import React from 'react';

const C = {
  bg: "#fdf6f0",
  bgAlt: "#f7ebe4",
  surface: "rgba(255,255,255,0.8)",
  surfaceHover: "rgba(255,255,255,0.9)",
  border: "rgba(0,0,0,0.1)",
  borderHover: "rgba(0,0,0,0.2)",
  primary: "#f7c8c2",
  primaryGlow: "rgba(247,200,194,0.25)",
  secondary: "#a8d5ba",
  text: "#333333",
  textMuted: "rgba(51,51,51,0.6)",
  textSubtle: "rgba(51,51,51,0.4)",
  font: "'Poppins', sans-serif",
};

export default function Footer() {
  return (
    <footer
      style={{
        background: C.bg,
        borderTop: `1px solid ${C.border}`,
        padding: "80px 80px 40px",
        fontFamily: C.font,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "60px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ maxWidth: "240px" }}>
          <h1
            style={{
              fontSize: "24px",
              fontWeight: "700",
              background: `linear-gradient(90deg, ${C.primary}, ${C.secondary})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              margin: 0,
            }}
          >
            Pastel Plate
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: C.textSubtle,
              marginTop: "8px",
            }}
          >
            Savor the art of modern dining.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            gap: "64px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "12px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: C.textSubtle,
                fontWeight: 600,
                marginBottom: "16px",
              }}
            >
              Explore
            </h3>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Home
            </a>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Recipes
            </a>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Categories
            </a>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              About Us
            </a>
          </div>
          <div>
            <h3
              style={{
                fontSize: "12px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: C.textSubtle,
                fontWeight: 600,
                marginBottom: "16px",
              }}
            >
              Services
            </h3>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Catering
            </a>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Private Events
            </a>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Gift Cards
            </a>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Reservations
            </a>
          </div>
          <div>
            <h3
              style={{
                fontSize: "12px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: C.textSubtle,
                fontWeight: 600,
                marginBottom: "16px",
              }}
            >
              Contact
            </h3>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Email Us
            </a>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Call Us
            </a>
            <a
              href="#"
              style={{
                fontSize: "14px",
                color: C.textMuted,
                cursor: "pointer",
                display: "block",
                marginBottom: "10px",
              }}
              onMouseOver={(e) => (e.target.style.color = C.text)}
              onMouseOut={(e) => (e.target.style.color = C.textMuted)}
            >
              Visit Us
            </a>
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1px solid ${C.border}`,
          paddingTop: "32px",
          marginTop: "0",
        }}
      >
        <p
          style={{
            fontSize: "13px",
            color: C.textSubtle,
            margin: 0,
          }}
        >
          © 2026 Pastel Plate. All rights reserved.
        </p>
        <p
          style={{
            fontSize: "13px",
            color: C.textSubtle,
            margin: 0,
          }}
        >
          Built with AgentIQ
        </p>
      </div>
    </footer>
  );
}