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

const Hero = () => {
  const [primaryHover, setPrimaryHover] = useState(false);
  const gradientWords = ["Recipes", "Mood"];
  const images = [
    "https://images.unsplash.com/photo-1512058454905-6b841e7ad132?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHwxfHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1512058415932-f76460c26fe3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHwyfHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1677691824304-279660ceece3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHwzfHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1615494937387-40ae92370e2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHw0fHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1495521821757-a1efb6729352?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NjgwNDF8MHwxfHNlYXJjaHw1fHxyZWNpcGUlMjB3ZWJzaXRlJTBEJTBBVXNlciUyMGRpcmVjdGlvbiUzQSUyMG1vZGVybnxlbnwwfHx8fDE3ODI0ODU2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "flex-end",
        padding: "0 0 80px 80px",
        backgroundImage: `url(${images[currentImage]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(8,8,15,0.95) 0%, rgba(8,8,15,0.4) 60%, rgba(8,8,15,0.1) 100%)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "640px",
          color: C.text,
        }}
      >
        <div
          style={{
            fontSize: "11px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: C.primary,
            fontWeight: 600,
            marginBottom: "24px",
          }}
        >
          Featured Recipes
        </div>
        <h1
          style={{
            fontSize: C.heroSize,
            fontWeight: C.heroWeight,
            letterSpacing: C.heroTracking,
            lineHeight: C.heroLH,
            marginBottom: "24px",
          }}
        >
          {`Discover Recipes for Every Mood`.split(" ").map((word, i) =>
            gradientWords.includes(word) ? (
              <span
                key={i}
                style={{
                  background: `linear-gradient(135deg, ${C.primary}, ${C.secondary})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline",
                }}
              >
                {word}
              </span>
            ) : (
              <span key={i} style={{ color: C.text, display: "inline" }}>
                {word}{" "}
              </span>
            )
          )}
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: C.textMuted,
            lineHeight: 1.75,
            maxWidth: "520px",
            marginBottom: "40px",
          }}
        >
          Explore modern, easy-to-follow recipes with a pastel touch.
        </p>
        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "center",
          }}
        >
          <button
            onMouseEnter={() => setPrimaryHover(true)}
            onMouseLeave={() => setPrimaryHover(false)}
            style={{
              background: `linear-gradient(135deg, ${C.primary}, ${C.secondary})`,
              padding: "14px 32px",
              borderRadius: C.btnR,
              border: "none",
              color: "#fff",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: primaryHover ? C.glow : C.btnShadow,
              transform: primaryHover ? C.lift : "translateY(0)",
              transition: C.ease,
            }}
          >
            Browse Recipes Now
          </button>
          <button
            style={{
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              padding: "14px 32px",
              borderRadius: C.btnR,
              color: C.text,
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.target.style.background = C.surfaceHover)
            }
            onMouseLeave={(e) => (e.target.style.background = "transparent")}
          >
            View Categories →
          </button>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          pointerEvents: "none",
          top: "-10%",
          right: "-5%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${C.primaryGlow} 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />
    </section>
  );
};

export default Hero;