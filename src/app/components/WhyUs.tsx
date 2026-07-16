"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import TiltCard from "./TiltCard";

const reasons = [
  { icon: "🏆", title: "Exclusive Mandate Model",    desc: "We take full ownership and accountability of your sales — no sub-brokering, no dilution of your brand, no conflict of interest." },
  { icon: "📊", title: "SalesOS™ Technology",        desc: "Proprietary CRM and analytics platform delivering real-time visibility into pipeline, conversion rates, and team performance." },
  { icon: "👥", title: "Dedicated Sales Team",       desc: "8–12 member senior sales team per project, trained on your inventory, pricing, and unique value proposition." },
  { icon: "📈", title: "Data-Backed Strategy",       desc: "Micro-market analysis, competitive benchmarking, and demand forecasting ensure your pricing and positioning are always optimal." },
  { icon: "⚡", title: "Speed to Market",            desc: "We go from mandate signing to active selling in 14 days or fewer — the fastest GTM execution in the industry." },
  { icon: "🤝", title: "B2B Partnership Ethos",      desc: "We function as an extension of your leadership team. Full transparency, weekly reviews, quarterly board presentations." },
];

export default function WhyUs() {
  const gridRef   = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (headerRef.current) {
      const words = headerRef.current.querySelectorAll(".wy-word");
      gsap.from(words, {
        y: 55, opacity: 0, skewY: 3,
        duration: 0.75, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 82%", once: true },
      });
    }

    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll(".wy-card");
      gsap.from(cards, {
        y: 65, opacity: 0, scale: 0.94,
        duration: 0.72, stagger: { each: 0.1, grid: [2, 3], from: "start" },
        ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 78%", once: true },
      });
    }
  }, []);

  return (
    <section
      id="why-us"
      style={{
        background: "linear-gradient(180deg,#0a0f2c 0%,#050810 100%)",
        padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Accent orb */}
      <div style={{ position: "absolute", top: "-5%", right: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(43,59,140,0.2) 0%,transparent 70%)", filter: "blur(80px)", pointerEvents: "none" }} aria-hidden="true" />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "5rem" }}>
          <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>
            THE PROPSMART DIFFERENCE
          </span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: "1.2rem" }}>
            {["Why", "120+", "Developers"].map(w => (
              <span key={w} className="wy-word" style={{ display: "inline-block", marginRight: "0.3em" }}>{w}</span>
            ))}
            <br />
            <span className="wy-word" style={{ display: "inline-block", background: "linear-gradient(135deg,#d4b96a,#f5e1a4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Choose PROPSMART
            </span>
          </h2>
          <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "1.05rem", maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
            We don't just sell properties. We build systematic, technology-led sales engines for India's most ambitious real estate projects.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "1.5rem" }}
        >
          {reasons.map((r) => (
            <TiltCard
              key={r.title}
              className="wy-card"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(212,185,106,0.12)",
                borderRadius: "1.25rem",
                padding: "2rem",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
                cursor: "default",
              }}
            >
              <motion.div
                whileHover={{ borderColor: "rgba(212,185,106,0.42)", boxShadow: "0 20px 50px rgba(0,0,0,0.25)" }}
                style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start", borderRadius: "inherit" }}
              >
                <div style={{ width: 52, height: 52, borderRadius: "0.875rem", background: "rgba(212,185,106,0.1)", border: "1px solid rgba(212,185,106,0.22)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.45rem", flexShrink: 0 }}>
                  {r.icon}
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 600, color: "#fff", marginBottom: "0.6rem", lineHeight: 1.3 }}>
                    {r.title}
                  </h3>
                  <p style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.9rem", lineHeight: 1.7 }}>
                    {r.desc}
                  </p>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
