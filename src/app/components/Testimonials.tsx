"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const testimonials = [
  {
    quote:
      "PROPSMART transformed the way we sell. Within 6 months of signing the mandate, we achieved 78% inventory clearance — something we hadn't managed in 2 years.",
    author: "Rajesh Mehta",
    title: "CMD, Skyline Developers Ltd.",
    city: "Mumbai",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80",
  },
  {
    quote:
      "Their SalesOS™ platform gave us real-time visibility into our pipeline. For the first time, we knew exactly where every lead stood. Absolutely world-class execution.",
    author: "Priya Krishnamurthy",
    title: "Director – Sales, Prestige Group Pune",
    city: "Pune",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
  },
  {
    quote:
      "We had tried three different brokerages before PROPSMART. The difference is like night and day — dedicated team, structured process, and zero sub-brokering.",
    author: "Anand Sharma",
    title: "CEO, Horizon Realty",
    city: "Bengaluru",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
  },
  {
    quote:
      "PROPSMART's data-backed pricing strategy helped us achieve 12% above our initial ask. Their market intelligence is unmatched in the industry.",
    author: "Vikram Nair",
    title: "VP Marketing, Oberoi Realty NCR",
    city: "Delhi NCR",
    stars: 5,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
  },
];

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="#d4b96a" aria-hidden="true">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.966a1 1 0 00.95.69h4.17c.969 0 1.371 1.24.588 1.81l-3.376 2.453a1 1 0 00-.364 1.118l1.286 3.966c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.376 2.453c-.784.57-1.838-.197-1.539-1.118l1.286-3.966a1 1 0 00-.364-1.118L2.63 9.393c-.783-.57-.38-1.81.588-1.81h4.17a1 1 0 00.951-.69l1.286-3.966z" />
  </svg>
);

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section
      id="testimonials"
      style={{
        background: "linear-gradient(180deg, #050810 0%, #0a0f2c 100%)",
        padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative orb */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(212,185,106,0.06) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span
            style={{
              fontSize: "0.78rem",
              letterSpacing: "0.18em",
              color: "#d4b96a",
              fontWeight: 600,
              display: "block",
              marginBottom: "1rem",
            }}
          >
            CLIENT VOICES
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 700,
              color: "#fff",
              marginBottom: "1.2rem",
              lineHeight: 1.15,
            }}
          >
            Trusted by India's{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#d4b96a,#f5e1a4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Top Developers
            </span>
          </h2>
          <p
            style={{
              color: "rgba(201,209,232,0.65)",
              fontSize: "1.05rem",
              maxWidth: 560,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Over 120 projects. Billions in sales. Here's what our partners say about working with PROPSMART.
          </p>
        </motion.div>

        {/* Carousel */}
        <div style={{ position: "relative", maxWidth: 780, margin: "0 auto" }}>
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45 }}
            className="testimonial-card"
          >
            {/* Stars */}
            <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1.5rem" }}>
              {Array.from({ length: testimonials[active].stars }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>

            {/* Quote */}
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.1rem, 2vw, 1.3rem)",
                color: "#fff",
                lineHeight: 1.7,
                marginBottom: "2rem",
                fontStyle: "italic",
              }}
            >
              "{testimonials[active].quote}"
            </p>

            {/* Author */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <img
                src={testimonials[active].avatar}
                alt={testimonials[active].author}
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid rgba(212,185,106,0.3)",
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    color: "#fff",
                    fontSize: "0.95rem",
                  }}
                >
                  {testimonials[active].author}
                </div>
                <div
                  style={{
                    color: "rgba(201,209,232,0.55)",
                    fontSize: "0.82rem",
                  }}
                >
                  {testimonials[active].title} · {testimonials[active].city}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.25rem",
              marginTop: "2.5rem",
            }}
          >
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                border: "1px solid rgba(212,185,106,0.35)",
                background: "rgba(212,185,106,0.08)",
                color: "#d4b96a",
                cursor: "pointer",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.25s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(212,185,106,0.18)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(212,185,106,0.08)")}
            >
              ←
            </button>

            {/* Dots */}
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  style={{
                    width: i === active ? 24 : 8,
                    height: 8,
                    borderRadius: "1rem",
                    background: i === active ? "#d4b96a" : "rgba(212,185,106,0.25)",
                    border: "none",
                    cursor: "pointer",
                    transition: "width 0.3s, background 0.3s",
                    padding: 0,
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                border: "1px solid rgba(212,185,106,0.35)",
                background: "rgba(212,185,106,0.08)",
                color: "#d4b96a",
                cursor: "pointer",
                fontSize: "1.1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.25s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(212,185,106,0.18)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(212,185,106,0.08)")}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
