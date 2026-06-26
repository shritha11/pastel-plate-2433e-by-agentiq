import React from 'react';
import Navbar from './Navbar.jsx';
import Hero from './Hero.jsx';
import Story from './Story.jsx';
import Menu from './Menu.jsx';
import Gallery from './Gallery.jsx';
import Feedback from './Feedback.jsx';
import Reservations from './Reservations.jsx';
import Footer from './Footer.jsx';

// ─── DESIGN TOKENS — use these exact values everywhere. Never invent hex colors. ───
const C = {
  bg:           "#fdf6f0",
  bgAlt:        "#f7ebe4",
  surface:      "rgba(255,255,255,0.8)",
  surfaceHover: "rgba(255,255,255,0.9)",
  border:       "rgba(0,0,0,0.1)",
  borderHover:  "rgba(0,0,0,0.2)",
  primary:      "#f7c8c2",
  primaryGlow:  "rgba(247,200,194,0.25)",
  secondary:    "#a8d5ba",
  text:         "#333333",
  textMuted:    "rgba(51,51,51,0.6)",
  textSubtle:   "rgba(51,51,51,0.4)",
  heroSize:     "clamp(50px, 8vw, 100px)",
  h2Size:       "clamp(32px, 5vw, 60px)",
  heroWeight:   700,
  heroTracking: "-0.03em",
  heroLH:       1,
  font:         "'Poppins', sans-serif",
  sectionPad:   "100px 60px",
  maxW:         "1200px",
  cardPad:      "24px",
  gap:          "16px",
  cardR:        "16px",
  btnR:         "50px",
  shadow:       "0 2px 20px rgba(0,0,0,0.1)",
  glow:         "0 0 40px rgba(247,200,194,0.25)",
  btnShadow:    "0 4px 16px rgba(247,200,194,0.3)",
  ease:         "0.3s ease",
  lift:         "translateY(-2px)",
};


export default function App() {
  return (
    <div style={{
      background: "#fdf6f0",
      minHeight: "100vh",
      fontFamily: "'Poppins', sans-serif",
      color: "#333333",
      overflowX: "hidden"
    }}>
      {/* Render all components in order */}
      <Navbar />
      <Hero />
      <Story />
      <Menu />
      <Gallery />
      <Feedback />
      <Reservations />
      <Footer />
    </div>
  );
}