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

export default function Menu() {
  const menuItems = [
    {
      name: "Garden Fresh Salad",
      description: "Crisp greens, seasonal vegetables, and a light vinaigrette.",
      price: "$12",
      image: "https://images.unsplash.com/photo-1512058415932-f76460c26fe3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHwyfHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Pasta Primavera",
      description: "Fresh pasta tossed with seasonal vegetables and a creamy sauce.",
      price: "$18",
      image: "https://images.unsplash.com/photo-1677691824304-279660ceece3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHwzfHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Grilled Salmon",
      description: "Perfectly grilled salmon served with lemon butter sauce.",
      price: "$24",
      image: "https://images.unsplash.com/photo-1615494937387-40ae92370e2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHw0fHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Decadent Chocolate Cake",
      description: "Rich chocolate cake with a molten center and fresh berries.",
      price: "$10",
      image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHw1fHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  return (
    <section
      style={{
        backgroundColor: C.bg,
        padding: C.sectionPad,
        fontFamily: C.font,
      }}
    >
      <div
        style={{
          maxWidth: C.maxW,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: C.h2Size,
            fontWeight: C.heroWeight,
            letterSpacing: C.heroTracking,
            color: C.text,
            marginBottom: "40px",
          }}
        >
          Our Menu
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: C.gap,
          }}
        >
          {menuItems.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: C.surface,
                borderRadius: C.cardR,
                boxShadow: C.shadow,
                overflow: "hidden",
                transition: C.ease,
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  padding: C.cardPad,
                }}
              >
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    color: C.text,
                    marginBottom: "8px",
                  }}
                >
                  {item.name}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: C.textMuted,
                    marginBottom: "16px",
                  }}
                >
                  {item.description}
                </p>
                <p
                  style={{
                    fontSize: "16px",
                    fontWeight: "bold",
                    color: C.primary,
                  }}
                >
                  {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}