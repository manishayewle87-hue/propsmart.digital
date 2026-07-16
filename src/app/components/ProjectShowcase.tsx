"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Link from "next/link";
import { projectsData as projects } from "../../data/projects";

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: "#d4b96a" }}>{value}</div>
      <div style={{ fontSize: "0.68rem", letterSpacing: "0.08em", color: "rgba(201,209,232,0.5)", marginTop: "0.15rem" }}>{label}</div>
    </div>
  );
}

export default function ProjectShowcase() {
  const [hovered, setHovered] = useState<number | null>(null);
  const headerRef  = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<HTMLDivElement>(null);
  const imageRefs  = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs   = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Header words reveal
    if (headerRef.current) {
      gsap.from(headerRef.current.querySelectorAll(".ps-word"), {
        y: 55, opacity: 0, skewY: 3, duration: 0.75, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 82%", once: true },
      });
    }

    // Per-card: clip-path curtain reveal on the image + card entrance
    cardRefs.current.forEach((card, i) => {
      const imgWrap = imageRefs.current[i];
      if (!card) return;

      // Card slides up from below
      gsap.from(card, {
        y: 90, opacity: 0, scale: 0.93,
        duration: 0.85, ease: "power3.out",
        delay: i * 0.18,
        scrollTrigger: { trigger: card, start: "top 82%", once: true },
      });

      // Image curtain rises from bottom (clip-path)
      if (imgWrap) {
        gsap.from(imgWrap, {
          clipPath: "inset(100% 0 0 0)",
          duration: 1.1,
          ease: "power3.out",
          delay: i * 0.18 + 0.15,
          scrollTrigger: { trigger: card, start: "top 82%", once: true },
        });
      }
    });

    // Scroll parallax — image moves slower than scroll
    imageRefs.current.forEach((imgWrap) => {
      if (!imgWrap) return;
      const img = imgWrap.querySelector("img") as HTMLImageElement | null;
      if (!img) return;
      gsap.to(img, {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: imgWrap, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }, []);

  return (
    <section
      id="projects"
      style={{ background: "linear-gradient(180deg,#050810 0%,#0a0f2c 100%)", padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)", position: "relative", overflow: "hidden" }}
    >
      {/* Glow orb */}
      <div style={{ position: "absolute", top: "8%", left: "50%", transform: "translateX(-50%)", width: 900, height: 400, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(212,185,106,0.05) 0%,transparent 70%)", filter: "blur(80px)", pointerEvents: "none" }} aria-hidden="true" />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "5rem" }}>
          <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>FEATURED MANDATES</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: "1.2rem" }}>
            {["Projects", "We've"].map(w => <span key={w} className="ps-word" style={{ display: "inline-block", marginRight: "0.3em" }}>{w}</span>)}
            <span className="ps-word shimmer-heading-gold" style={{ display: "inline-block" }}>Delivered</span>
          </h2>
          <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "1.05rem", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
            From launch to 100% closure — real results, real buildings, real impact.
          </p>
        </div>

        {/* Cards grid */}
        <div ref={cardsRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%, 340px), 1fr))", gap: "2rem" }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              ref={el => { cardRefs.current[i] = el; }}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              whileHover={{ borderColor: "rgba(212,185,106,0.5)", boxShadow: "0 30px 70px rgba(0,0,0,0.5), 0 0 40px rgba(212,185,106,0.1)" }}
              style={{ borderRadius: "1.5rem", overflow: "hidden", border: "1px solid rgba(212,185,106,0.15)", background: "rgba(255,255,255,0.03)", backdropFilter: "blur(12px)", cursor: "default", position: "relative", transition: "border-color 0.35s, box-shadow 0.35s" }}
            >
              {/* Image with parallax container */}
              <div ref={el => { imageRefs.current[i] = el; }} style={{ position: "relative", height: 270, overflow: "hidden" }}>
                <motion.img
                  src={p.image} alt={p.name}
                  style={{ width: "100%", height: "115%", objectFit: "cover", display: "block", objectPosition: "center top" }}
                  animate={{ scale: hovered === i ? 1.08 : 1 }}
                  transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                />
                {/* Gradient overlay */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(5,8,16,0.96) 0%,rgba(5,8,16,0.3) 50%,transparent 100%)" }} />

                {/* Scan line on hover */}
                <AnimatePresence>
                  {hovered === i && (
                    <motion.div
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="scan-line"
                    />
                  )}
                </AnimatePresence>

                {/* Badge */}
                <motion.div
                  animate={p.badge === "LIVE MANDATE" ? { opacity: [1, 0.5, 1] } : {}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  style={{ position: "absolute", top: "1rem", left: "1rem", background: `${p.badgeColor}22`, border: `1px solid ${p.badgeColor}66`, borderRadius: "2rem", padding: "0.3rem 0.9rem", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.12em", color: p.badgeColor }}
                >
                  {p.badge === "LIVE MANDATE" && <span style={{ marginRight: "0.4em", animation: "pulse-gold 1.5s ease-in-out infinite" }}>●</span>}
                  {p.badge}
                </motion.div>

                {/* Floor pill */}
                <div style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(10,15,44,0.8)", backdropFilter: "blur(8px)", borderRadius: "0.6rem", padding: "0.3rem 0.8rem", fontSize: "0.7rem", color: "rgba(201,209,232,0.7)", letterSpacing: "0.06em" }}>
                  {p.floors}
                </div>

                {/* Project name on image */}
                <div style={{ position: "absolute", bottom: "1rem", left: "1.25rem", right: "1.25rem" }}>
                  <motion.div
                    animate={{ y: hovered === i ? -4 : 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: "#fff", lineHeight: 1.2 }}
                  >
                    {p.name}
                  </motion.div>
                  <div style={{ fontSize: "0.8rem", color: "rgba(201,209,232,0.65)", marginTop: "0.2rem", letterSpacing: "0.04em" }}>{p.city}</div>
                </div>
              </div>

              {/* Stats row */}
              <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid rgba(212,185,106,0.1)", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0.5rem" }}>
                <StatPill label="SOLD VALUE" value={p.stats.value} />
                <StatPill label="UNITS"      value={p.stats.units} />
                <StatPill label="TIMELINE"   value={p.stats.timeline} />
                <StatPill label="SOLD"        value={p.stats.sold} />
              </div>

              {/* Highlights */}
              <div style={{ padding: "1rem 1.5rem" }}>
                <div style={{ fontSize: "0.72rem", letterSpacing: "0.1em", color: "rgba(212,185,106,0.6)", fontWeight: 600, marginBottom: "0.75rem" }}>
                  {p.type.toUpperCase()}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {p.highlights.map((h, hi) => (
                    <motion.span
                      key={h}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: hi * 0.08 + i * 0.15 }}
                      style={{ fontSize: "0.75rem", background: "rgba(212,185,106,0.08)", border: "1px solid rgba(212,185,106,0.2)", borderRadius: "2rem", padding: "0.25rem 0.7rem", color: "rgba(201,209,232,0.75)" }}
                    >
                      ✦ {h}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Hover CTA */}
              <AnimatePresence>
                {hovered === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25 }}
                    style={{ padding: "0 1.5rem 1.25rem" }}
                  >
                    <Link href={`/projects/${p.slug}`} style={{ display: "block", textAlign: "center", padding: "0.65rem", borderRadius: "0.75rem", background: "linear-gradient(135deg,rgba(212,185,106,0.16),rgba(212,185,106,0.05))", border: "1px solid rgba(212,185,106,0.3)", color: "#d4b96a", fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.08em", textDecoration: "none" }}>
                      VIEW CASE STUDY →
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
