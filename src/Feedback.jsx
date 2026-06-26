import React from 'react';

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

export default function Feedback() {
  const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your feedback!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section style={{ backgroundColor: C.bgAlt, padding: C.sectionPad }}>
      <div style={{ maxWidth: C.maxW, margin: '0 auto', textAlign: 'center' }}>
        <h2
          style={{
            fontSize: C.h2Size,
            fontWeight: C.heroWeight,
            letterSpacing: C.heroTracking,
            lineHeight: C.heroLH,
            color: C.text,
            marginBottom: C.gap,
          }}
        >
          We Value Your Feedback
        </h2>
        <p style={{ color: C.textMuted, marginBottom: C.gap }}>
          At Pastel Plate, your thoughts help us grow and serve you better. Please share your experience with us.
        </p>
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: C.surface,
            padding: C.cardPad,
            borderRadius: C.cardR,
            boxShadow: C.shadow,
            display: 'flex',
            flexDirection: 'column',
            gap: C.gap,
          }}
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            style={{
              padding: '10px',
              borderRadius: C.btnR,
              border: `1px solid ${C.border}`,
              fontSize: '16px',
              color: C.text,
              fontFamily: C.font,
            }}
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            style={{
              padding: '10px',
              borderRadius: C.btnR,
              border: `1px solid ${C.border}`,
              fontSize: '16px',
              color: C.text,
              fontFamily: C.font,
            }}
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Feedback"
            required
            rows="5"
            style={{
              padding: '10px',
              borderRadius: C.cardR,
              border: `1px solid ${C.border}`,
              fontSize: '16px',
              color: C.text,
              fontFamily: C.font,
              resize: 'none',
            }}
          />
          <button
            type="submit"
            style={{
              backgroundColor: C.primary,
              color: '#fff',
              padding: '12px 24px',
              borderRadius: C.btnR,
              border: 'none',
              fontSize: '16px',
              fontWeight: 'bold',
              fontFamily: C.font,
              cursor: 'pointer',
              boxShadow: C.btnShadow,
              transition: C.ease,
            }}
            onMouseOver={(e) => (e.target.style.transform = C.lift)}
            onMouseOut={(e) => (e.target.style.transform = 'translateY(0)')}
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </section>
  );
}