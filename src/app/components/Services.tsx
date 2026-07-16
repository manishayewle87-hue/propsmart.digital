"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  BuildingOffice2Icon, MegaphoneIcon, ScaleIcon,
  WrenchScrewdriverIcon, ChartBarIcon, UserGroupIcon,
} from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import TiltCard from "./TiltCard";

const services = [
  { icon: BuildingOffice2Icon, title: "Property Valuation",          desc: "Hyper-accurate, data-driven valuations for residential, commercial, and mixed-use assets across India's top micro-markets." },
  { icon: MegaphoneIcon,       title: "Marketing & Promotion",        desc: "360° omni-channel campaigns — digital, physical, and experiential — engineered to attract HNI and investor audiences." },
  { icon: ScaleIcon,           title: "Negotiation & Deal Closure",   desc: "Senior-level deal management with proven closure frameworks that protect your margin and accelerate velocity." },
  { icon: WrenchScrewdriverIcon, title: "Post-Sale Support",          desc: "End-to-end handholding: documentation, legal coordination, registry, and seamless buyer transition." },
  { icon: ChartBarIcon,        title: "Sales Analytics & Reporting",  desc: "Real-time dashboards, weekly performance reviews, and predictive insights to keep you ahead of the market." },
  { icon: UserGroupIcon,       title: "Channel Partner Network",      desc: "Access to 2,000+ verified channel partners across India, fuelled by our proprietary partner management platform." },
];

export default function Services() {
  const gridRef   = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Header words reveal
    if (headerRef.current) {
      const words = headerRef.current.querySelectorAll(".reveal-word");
      gsap.from(words, {
        y: 60, opacity: 0, skewY: 4,
        duration: 0.75, stagger: 0.07, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 82%", once: true },
      });
    }

    // Cards stagger
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll(".service-anim-card");
      gsap.from(cards, {
        y: 70, opacity: 0, scale: 0.93,
        duration: 0.7, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 80%", once: true },
      });
    }
  }, []);

  return (
    <section
      id="services"
      style={{
        background: "linear-gradient(180deg,#0a0f2c 0%,#050810 100%)",
        padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Accent orb */}
      <div style={{ position: "absolute", top: "10%", right: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(43,59,140,0.25) 0%,transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} aria-hidden="true" />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "4rem", overflow: "hidden" }}>
          <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>
            WHAT WE DELIVER
          </span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: "1.2rem", overflow: "hidden" }}>
            {["End-to-End", "Sole Selling"].map(w => (
              <span key={w} className="reveal-word" style={{ display: "inline-block", marginRight: "0.35em" }}>{w}</span>
            ))}
            <br />
            <span className="reveal-word" style={{ display: "inline-block", background: "linear-gradient(135deg,#d4b96a,#f5e1a4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Mandate Services
            </span>
          </h2>
          <p className="reveal-word" style={{ color: "rgba(201,209,232,0.65)", fontSize: "1.05rem", maxWidth: 640, margin: "0 auto", lineHeight: 1.7 }}>
            As the top sole selling agency in Pune, we offer a complete suite of services designed to accelerate velocity and maximize realization.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "1.5rem" }}
        >
          {services.map((svc) => (
            <TiltCard
              key={svc.title}
              className="service-anim-card"
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(14px)",
                border: "1px solid rgba(212,185,106,0.14)",
                borderRadius: "1.25rem",
                padding: "2rem",
                cursor: "default",
                transition: "border-color 0.3s, box-shadow 0.3s",
              }}
            >
              <motion.div
                whileHover={{
                  borderColor: "rgba(212,185,106,0.5)",
                  boxShadow: "0 20px 55px rgba(0,0,0,0.3),0 0 32px rgba(212,185,106,0.12)",
                }}
                style={{ borderRadius: "inherit" }}
              >
                {/* Icon */}
                <div style={{ width: 52, height: 52, borderRadius: "0.75rem", background: "rgba(212,185,106,0.12)", border: "1px solid rgba(212,185,106,0.25)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                  <svc.icon style={{ width: 26, height: 26, color: "#d4b96a" }} />
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 600, color: "#fff", marginBottom: "0.75rem" }}>
                  {svc.title}
                </h3>
                <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "0.92rem", lineHeight: 1.7 }}>
                  {svc.desc}
                </p>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
