"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const steps = [
  { step: "01", title: "Mandate Onboarding",    desc: "We conduct deep due diligence on your project, micro-market analysis, competitive benchmarking, and sales audit before signing a mandate." },
  { step: "02", title: "Strategy & Launch",      desc: "Our senior strategists craft a bespoke GTM plan — pricing strategy, positioning narrative, channel mix, and a phased launch roadmap." },
  { step: "03", title: "Active Sales Execution", desc: "Dedicated sales directors, trained on-site teams, and our 2,000+ partner network work in concert to generate and convert qualified leads." },
  { step: "04", title: "Transparent Reporting",  desc: "Weekly pipeline reviews, real-time CRM access, and quarterly board-level presentations keep you in full control at every stage." },
];

const advantages = [
  "Single point of accountability for all sales outcomes",
  "Dedicated 8–12 member sales team per mandate",
  "Proprietary SalesOS™ technology platform",
  "Guaranteed SLA-backed response times",
  "No sub-brokering — direct, quality-controlled sales",
  "Integrated legal & documentation support",
];

export default function Mandate() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const advRef   = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (headerRef.current) {
      gsap.from(headerRef.current.querySelectorAll(".m-word"), {
        y: 55, opacity: 0, skewY: 3, duration: 0.72, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 82%", once: true },
      });
    }

    if (stepsRef.current) {
      const cards = stepsRef.current.querySelectorAll(".step-card");
      // GSAP timeline: each step slides in with a connecting progress line
      const tl = gsap.timeline({
        scrollTrigger: { trigger: stepsRef.current, start: "top 78%", once: true },
      });
      tl.from(cards, {
        x: -60, opacity: 0, duration: 0.68, stagger: 0.15, ease: "power3.out",
      });
    }

    if (advRef.current) {
      const items = advRef.current.querySelectorAll(".adv-item");
      gsap.from(items, {
        x: -30, opacity: 0, duration: 0.55, stagger: 0.07, ease: "power2.out",
        scrollTrigger: { trigger: advRef.current, start: "top 82%", once: true },
      });
    }
  }, []);

  return (
    <section
      id="mandate"
      style={{ background: "linear-gradient(180deg,#050810 0%,#0a0f2c 100%)", padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)", position: "relative", overflow: "hidden" }}
    >
      {/* Accent orb */}
      <div style={{ position: "absolute", bottom: "-5%", left: "-8%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(212,185,106,0.07) 0%,transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} aria-hidden="true" />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "5rem" }}>
          <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>THE PROPSMART MODEL</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, color: "#fff", marginBottom: "1.2rem", lineHeight: 1.15 }}>
            {["Why", "Choose", "an"].map(w => (
              <span key={w} className="m-word" style={{ display: "inline-block", marginRight: "0.3em" }}>{w}</span>
            ))}
            <br />
            <span className="m-word" style={{ display: "inline-block", background: "linear-gradient(135deg,#d4b96a,#f5e1a4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Exclusive Mandate?
            </span>
          </h2>
          <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "1.05rem", maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>
            A PROPSMART mandate is not a listing. It is a strategic partnership with full ownership of your sales outcome.
          </p>
        </div>

        {/* Steps */}
        <div ref={stepsRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.5rem", marginBottom: "5rem" }}>
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              className="step-card"
              whileHover={{ y: -6, borderColor: "rgba(212,185,106,0.45)", boxShadow: "0 24px 55px rgba(0,0,0,0.3),0 0 28px rgba(212,185,106,0.1)" }}
              style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(12px)", border: "1px solid rgba(212,185,106,0.12)", borderRadius: "1.25rem", padding: "2rem", position: "relative", transition: "border-color 0.3s, box-shadow 0.3s" }}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "3.5rem", fontWeight: 700, color: "rgba(212,185,106,0.1)", lineHeight: 1, position: "absolute", top: "1.2rem", right: "1.5rem" }}>{s.step}</div>
              <div style={{ width: 36, height: 3, background: "linear-gradient(90deg,#d4b96a,#f5e1a4)", borderRadius: 2, marginBottom: "1.25rem" }} />
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 600, color: "#fff", marginBottom: "0.75rem" }}>{s.title}</h3>
              <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "0.9rem", lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Advantages */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ background: "rgba(212,185,106,0.04)", border: "1px solid rgba(212,185,106,0.18)", borderRadius: "1.5rem", padding: "3rem" }}
        >
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", fontWeight: 600, color: "#fff", marginBottom: "2rem", textAlign: "center" }}>The PROPSMART Advantage</h3>
          <div ref={advRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1rem" }}>
            {advantages.map((adv) => (
              <div key={adv} className="adv-item" style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                <CheckCircleIcon style={{ width: 22, height: 22, color: "#d4b96a", flexShrink: 0, marginTop: 2 }} />
                <span style={{ color: "rgba(201,209,232,0.8)", fontSize: "0.92rem", lineHeight: 1.6 }}>{adv}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
