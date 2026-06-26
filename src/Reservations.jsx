import React, { useState } from 'react';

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
  heroSize: "clamp(50px, 8vw, 100px)",
  h2Size: "clamp(32px, 5vw, 60px)",
  heroWeight: 700,
  heroTracking: "-0.03em",
  heroLH: 1,
  font: "'Poppins', sans-serif",
  sectionPad: "100px 60px",
  maxW: "1200px",
  cardPad: "24px",
  gap: "16px",
  cardR: "16px",
  btnR: "50px",
  shadow: "0 2px 20px rgba(0,0,0,0.1)",
  glow: "0 0 40px rgba(247,200,194,0.25)",
  btnShadow: "0 4px 16px rgba(247,200,194,0.3)",
  ease: "0.3s ease",
  lift: "translateY(-2px)",
};

export default function Reservations() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '',
    specialRequests: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState({ ...formState, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Reservation submitted for ${formState.name}`);
    setFormState({
      name: '',
      email: '',
      date: '',
      time: '',
      guests: '',
      specialRequests: '',
    });
  };

  return (
    <section
      style={{
        backgroundColor: C.bg,
        padding: C.sectionPad,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: C.maxW,
          margin: '0 auto',
          backgroundColor: C.surface,
          padding: C.cardPad,
          borderRadius: C.cardR,
          boxShadow: C.shadow,
        }}
      >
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
          Reserve Your Table at Pastel Plate
        </h2>
        <p
          style={{
            color: C.textMuted,
            marginBottom: C.gap,
          }}
        >
          Experience the perfect blend of flavors and ambiance. Book your table
          now!
        </p>
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: C.gap,
              marginBottom: C.gap,
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formState.name}
              onChange={handleChange}
              required
              style={{
                padding: C.cardPad,
                borderRadius: C.btnR,
                border: `1px solid ${C.border}`,
                fontSize: '16px',
                outline: 'none',
                transition: C.ease,
              }}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formState.email}
              onChange={handleChange}
              required
              style={{
                padding: C.cardPad,
                borderRadius: C.btnR,
                border: `1px solid ${C.border}`,
                fontSize: '16px',
                outline: 'none',
                transition: C.ease,
              }}
            />
            <input
              type="date"
              name="date"
              value={formState.date}
              onChange={handleChange}
              required
              style={{
                padding: C.cardPad,
                borderRadius: C.btnR,
                border: `1px solid ${C.border}`,
                fontSize: '16px',
                outline: 'none',
                transition: C.ease,
              }}
            />
            <input
              type="time"
              name="time"
              value={formState.time}
              onChange={handleChange}
              required
              style={{
                padding: C.cardPad,
                borderRadius: C.btnR,
                border: `1px solid ${C.border}`,
                fontSize: '16px',
                outline: 'none',
                transition: C.ease,
              }}
            />
            <input
              type="number"
              name="guests"
              placeholder="Number of Guests"
              value={formState.guests}
              onChange={handleChange}
              required
              style={{
                padding: C.cardPad,
                borderRadius: C.btnR,
                border: `1px solid ${C.border}`,
                fontSize: '16px',
                outline: 'none',
                transition: C.ease,
              }}
            />
            <textarea
              name="specialRequests"
              placeholder="Special Requests (optional)"
              value={formState.specialRequests}
              onChange={handleChange}
              style={{
                padding: C.cardPad,
                borderRadius: C.cardR,
                border: `1px solid ${C.border}`,
                fontSize: '16px',
                outline: 'none',
                transition: C.ease,
                resize: 'none',
                height: '100px',
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              backgroundColor: C.primary,
              color: 'white',
              padding: '12px 24px',
              borderRadius: C.btnR,
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
              boxShadow: C.btnShadow,
              transition: C.ease,
            }}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = C.primaryHover)
            }
            onMouseOut={(e) => (e.target.style.backgroundColor = C.primary)}
          >
            Book Now
          </button>
        </form>
      </div>
    </section>
  );
}