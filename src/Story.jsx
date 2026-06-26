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

export default function Story() {
  return (
    <section
      style={{
        backgroundColor: C.bgAlt,
        padding: C.sectionPad,
        fontFamily: C.font,
        color: C.text,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: C.maxW,
          margin: '0 auto',
        }}
      >
        <h2
          style={{
            fontSize: C.h2Size,
            fontWeight: C.heroWeight,
            letterSpacing: C.heroTracking,
            lineHeight: C.heroLH,
            marginBottom: '24px',
          }}
        >
          Our Story
        </h2>
        <p
          style={{
            fontSize: '18px',
            lineHeight: '1.6',
            color: C.textMuted,
            marginBottom: '40px',
          }}
        >
          At Pastel Plate, we believe that food is more than just sustenance—it's
          a way to bring people together, to celebrate, and to create memories.
          Our journey began with a passion for fresh, wholesome ingredients and
          a love for vibrant flavors. Today, we are proud to serve dishes that
          are as beautiful as they are delicious, crafted with care and a touch
          of creativity.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: C.gap,
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1512058454905-6b841e7ad132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHwxfHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Pastel Plate hero"
            style={{
              width: '100%',
              borderRadius: C.cardR,
              boxShadow: C.shadow,
            }}
          />
          <img
            src="https://images.unsplash.com/photo-1512058415932-f76460c26fe3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHwyfHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Fresh ingredients"
            style={{
              width: '100%',
              borderRadius: C.cardR,
              boxShadow: C.shadow,
            }}
          />
          <img
            src="https://images.unsplash.com/photo-1677691824304-279660ceece3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHwzfHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Artisan dishes"
            style={{
              width: '100%',
              borderRadius: C.cardR,
              boxShadow: C.shadow,
            }}
          />
        </div>
      </div>
    </section>
  );
}