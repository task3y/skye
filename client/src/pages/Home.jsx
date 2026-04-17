import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  delay: Math.random() * 4,
  duration: Math.random() * 3 + 2,
}));

const SPARKLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.random() * 90 + 5,
  y: Math.random() * 90 + 5,
  delay: Math.random() * 5,
}));

const Home = () => {
  const navigate = useNavigate();
  const heroRef = useRef();

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const items = el.querySelectorAll(".reveal");
    items.forEach((item, i) => {
      item.style.animationDelay = `${i * 0.12}s`;
      item.classList.add("revealed");
    });
  }, []);

  return (
    <div className="home">
      {/* Star field */}
      <div className="starfield" aria-hidden="true">
        {STARS.map((s) => (
          <span
            key={s.id}
            className="star"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
        {SPARKLES.map((s) => (
          <span
            key={`sp-${s.id}`}
            className="sparkle"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              animationDelay: `${s.delay}s`,
            }}
          >
            +
          </span>
        ))}
      </div>

      {/* Glow orbs */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />

      {/* Navbar */}
      <nav className="home-nav">
        <div className="nav-brand">
          <img
            src="/src/assets/Cherry.jpg"
            alt="Skye"
            className="nav-logo-dot"
          />
          <span className="nav-brand-name">Skye</span>
        </div>
        <div className="nav-links">
          <span className="nav-tag">Skyward Dynamics</span>
        </div>
        <button className="nav-cta" onClick={() => navigate("/chat")}>
          Launch App
        </button>
      </nav>

      {/* Hero */}
      <section className="hero" ref={heroRef}>
        <div className="hero-badge reveal">
          <span className="badge-dot" />
          AI-Powered Robotics Assistant
        </div>
        <h1 className="hero-title reveal">
          Meet <em>Skye</em>.<br />
          Your Robotics
          <br />
          Command Center.
        </h1>
        <p className="hero-sub reveal">
          Ask questions. Browse robots. Place orders.
          <br />
          Get support. All in one intelligent interface built for Skyward
          Dynamics.
        </p>
        <div className="hero-actions reveal">
          <button className="btn-primary" onClick={() => navigate("/chat")}>
            Start Chatting
            <span className="material-symbols-rounded btn-icon">
              arrow_forward
            </span>
          </button>
          <button className="btn-ghost" onClick={() => navigate("/catalog")}>
            View Catalog
            <span className="material-symbols-rounded btn-icon">smart_toy</span>
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <h2 className="section-title">
          Everything you need,
          <br />
          in one place.
        </h2>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <p>
          © 2026 Skyward Dynamics · Gurugram, Haryana · hello@skywarddynamics.in
        </p>
      </footer>
    </div>
  );
};

export default Home;
