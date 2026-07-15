"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import ParticleCanvas from "./ParticleCanvas";
import MagneticWrapper from "./MagneticWrapper";
import AnimatedCounter from "./AnimatedCounter";
import gsap from "gsap";

/* ─────────────────────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────────────────────── */

function HeroArcs({ canAnimate }: { canAnimate: boolean }) {
  const refs = [
    useRef<SVGCircleElement>(null),
    useRef<SVGCircleElement>(null),
    useRef<SVGCircleElement>(null),
  ];

  useEffect(() => {
    if (!canAnimate) return;
    const radii = [340, 265, 195];
    refs.forEach((ref, i) => {
      const el = ref.current;
      if (!el) return;
      const circ = 2 * Math.PI * radii[i];
      el.style.strokeDasharray = String(circ);
      el.style.strokeDashoffset = String(circ);
      gsap.to(el, {
        strokeDashoffset: circ * [0.35, 0.55, 0.42][i],
        duration: 2.8 + i * 0.5,
        ease: "power2.out",
        delay: 0.6 + i * 0.25,
      });
    });
  }, [canAnimate]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none", overflow: "hidden" }}>
      <svg
        viewBox="0 0 900 900"
        style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "min(900px,100vw)", height: "min(900px,100vh)", opacity: 0.9 }}
        aria-hidden="true"
      >
        {/* Arcs */}
        <circle ref={refs[0]} cx="450" cy="450" r="340" fill="none" stroke="rgba(212,185,106,0.07)" strokeWidth="1" strokeLinecap="round" transform="rotate(-90 450 450)" />
        <circle ref={refs[1]} cx="450" cy="450" r="265" fill="none" stroke="rgba(212,185,106,0.11)" strokeWidth="1" strokeLinecap="round" transform="rotate(80 450 450)" />
        <circle ref={refs[2]} cx="450" cy="450" r="195" fill="none" stroke="rgba(212,185,106,0.09)" strokeWidth="0.75" strokeLinecap="round" transform="rotate(-45 450 450)" />

        {/* Cardinal tick marks */}
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 450 + 330 * Math.cos(rad); const y1 = 450 + 330 * Math.sin(rad);
          const x2 = 450 + 350 * Math.cos(rad); const y2 = 450 + 350 * Math.sin(rad);
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(212,185,106,0.25)" strokeWidth="1.5" />;
        })}

        {/* Cardinal dots */}
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return <circle key={`d${deg}`} cx={450 + 355 * Math.cos(rad)} cy={450 + 355 * Math.sin(rad)} r="2.5" fill="rgba(212,185,106,0.5)" />;
        })}

        {/* 45° dots */}
        {[45, 135, 225, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return <circle key={`d45-${deg}`} cx={450 + 268 * Math.cos(rad)} cy={450 + 268 * Math.sin(rad)} r="1.5" fill="rgba(212,185,106,0.3)" />;
        })}

        {/* Horizontal + vertical hairlines */}
        <line x1="70" y1="450" x2="120" y2="450" stroke="rgba(212,185,106,0.2)" strokeWidth="1" />
        <line x1="780" y1="450" x2="830" y2="450" stroke="rgba(212,185,106,0.2)" strokeWidth="1" />
        <line x1="450" y1="70" x2="450" y2="120" stroke="rgba(212,185,106,0.2)" strokeWidth="1" />
        <line x1="450" y1="780" x2="450" y2="830" stroke="rgba(212,185,106,0.2)" strokeWidth="1" />
      </svg>
    </div>
  );
}

/** Glass-morphism floating stat bubble */
function FloatingBubble({
  icon, value, label,
  posStyle, enterX, enterY,
  floatAnim, delay,
  canAnimate,
}: {
  icon: string; value: string; label: string;
  posStyle: React.CSSProperties;
  enterX: number; enterY: number;
  floatAnim: string;
  delay: number;
  canAnimate: boolean;
}) {
  return (
    <motion.div
      className="hero-bubble"
      initial={{ opacity: 0, x: enterX, y: enterY, scale: 0.6 }}
      animate={canAnimate ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, x: enterX, y: enterY, scale: 0.6 }}
      transition={{ delay, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: "absolute", zIndex: 9, ...posStyle }}
    >
      <div style={{ animation: `${floatAnim} ${3.5 + delay}s ease-in-out infinite` }}>
        <div style={{
          background: "rgba(10,15,44,0.55)",
          backdropFilter: "blur(18px)",
          border: "1px solid rgba(212,185,106,0.28)",
          borderRadius: "1.2rem",
          padding: "1rem 1.4rem",
          minWidth: 148,
          boxShadow: "0 12px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(212,185,106,0.12)",
        }}>
          {/* Scan line */}
          <div style={{ position: "relative", overflow: "hidden", borderRadius: "0.8rem" }}>
            <div className="scan-line" />
          </div>
          <div style={{ fontSize: "1.4rem", marginBottom: "0.4rem" }}>{icon}</div>
          <div style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.45rem", fontWeight: 700,
            background: "linear-gradient(135deg,#d4b96a,#f5e1a4)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}>
            {value}
          </div>
          <div style={{ color: "rgba(201,209,232,0.5)", fontSize: "0.7rem", letterSpacing: "0.1em", marginTop: "0.2rem", textTransform: "uppercase" }}>
            {label}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/** Character-by-character text reveal with blur */
function SplitChar({ text, delay = 0, style }: { text: string; delay?: number; style?: React.CSSProperties }) {
  return (
    <motion.span
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.022, delayChildren: delay } } }}
      style={style}
    >
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 14, filter: "blur(5px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
          }}
          style={{ display: ch === " " ? "inline" : "inline-block" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}

/* ─────────────────────────────────────────────────────────────
   STATS
───────────────────────────────────────────────────────────── */
const stats = [
  { prefix: "₹", end: 2500, suffix: "Cr+", label: "Sales Managed" },
  { prefix: "",  end: 120,  suffix: "+",   label: "Projects Mandated" },
  { prefix: "",  end: 15,   suffix: "+",   label: "Cities" },
  { prefix: "",  end: 98,   suffix: "%",   label: "Client Retention" },
];

const bubbles = [
  { icon: "🏙️", value: "₹2500Cr+", label: "Sales Managed",     posStyle: { left: "2%",  top: "22%" },  enterX: -60,  enterY: -30, floatAnim: "float-a", delay: 1.2 },
  { icon: "🏆", value: "120+",      label: "Projects Mandated", posStyle: { right: "2%", top: "22%" },  enterX: 60,   enterY: -30, floatAnim: "float-b", delay: 1.45 },
  { icon: "📍", value: "15+",       label: "Cities",            posStyle: { left: "2%",  bottom: "22%" }, enterX: -60, enterY: 30,  floatAnim: "float-c", delay: 1.7 },
  { icon: "⭐", value: "98%",       label: "Client Retention",  posStyle: { right: "2%", bottom: "22%" }, enterX: 60,  enterY: 30,  floatAnim: "float-d", delay: 1.95 },
];

/* ─────────────────────────────────────────────────────────────
   MAIN HERO
───────────────────────────────────────────────────────────── */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem("ps_preloader_done");
    if (hasLoaded) {
      setCanAnimate(true);
    } else {
      const handleDone = () => setCanAnimate(true);
      window.addEventListener("preloader-done", handleDone);
      return () => window.removeEventListener("preloader-done", handleDone);
    }
  }, []);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 55, damping: 20, mass: 0.7 });
  const springY = useSpring(rawY, { stiffness: 55, damping: 20, mass: 0.7 });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    rawX.set((e.clientX - window.innerWidth / 2) * 0.022);
    rawY.set((e.clientY - window.innerHeight / 2) * 0.022);
  };
  const onMouseLeave = () => { rawX.set(0); rawY.set(0); };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "linear-gradient(160deg,#060b20 0%,#0a0f2c 55%,#050810 100%)",
      }}
    >
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img src="/skyline.jpg" alt="" aria-hidden="true" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", opacity: 0.15 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(6,11,32,0.95) 0%,rgba(10,15,44,0.85) 55%,rgba(5,8,16,0.95) 100%)" }} />
      </div>
      <ParticleCanvas />

      {/* ── Animated SVG arcs ── */}
      <HeroArcs canAnimate={canAnimate} />

      {/* ── Floating orbs (parallax with mouse) ── */}
      <motion.div style={{ x: springX, y: springY, position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ x: [0, 50, -35, 0], y: [0, -70, 35, 0], opacity: [0.1, 0.22, 0.08, 0.1] }}
            transition={{ duration: 14 + i * 3, repeat: Infinity, ease: "easeInOut", delay: i * 1.8 }}
            style={{
              position: "absolute", borderRadius: "50%",
              background: `radial-gradient(circle,rgba(212,185,106,${0.13 + i * 0.03}),transparent 70%)`,
              width: `${200 + i * 90}px`, height: `${200 + i * 90}px`,
              top: `${8 + i * 12}%`, left: `${3 + i * 16}%`,
              filter: "blur(45px)",
            }}
          />
        ))}
      </motion.div>

      {/* ── Grid overlay ── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", backgroundImage: "linear-gradient(rgba(212,185,106,0.032) 1px,transparent 1px),linear-gradient(90deg,rgba(212,185,106,0.032) 1px,transparent 1px)", backgroundSize: "80px 80px" }} aria-hidden="true" />

      {/* ── Vignette ── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none", background: "radial-gradient(ellipse 75% 65% at 50% 50%,transparent 35%,rgba(5,8,16,0.75) 100%)" }} aria-hidden="true" />

      {/* ── Floating stat bubbles (desktop only via CSS) ── */}
      {bubbles.map((b) => (
        <FloatingBubble key={b.label} {...b} canAnimate={canAnimate} />
      ))}

      {/* ── Main content ── */}
      <motion.div
        style={{ x: springX, y: springY, position: "relative", zIndex: 10, maxWidth: 900, padding: "0 2rem", textAlign: "center" }}
      >
        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: -28, scale: 0.8 }}
          animate={canAnimate ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -28, scale: 0.8 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem", padding: "0.4rem 1.3rem", borderRadius: "2rem", border: "1px solid rgba(212,185,106,0.4)", background: "rgba(212,185,106,0.07)", marginBottom: "2rem", fontSize: "0.78rem", letterSpacing: "0.13em", color: "#d4b96a", fontWeight: 600 }}
        >
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#d4b96a", display: "inline-block", animation: "pulse-gold 2s ease-in-out infinite" }} />
          INDIA'S PREMIER B2B REAL ESTATE MANDATE PARTNER
        </motion.div>

        {/* PROPSMART — word stagger + per-word shimmer classes */}
        <motion.h1
          initial="hidden"
          animate={canAnimate ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(3.4rem,8.8vw,6.8rem)", fontWeight: 700, lineHeight: 1.04, marginBottom: "1.5rem", letterSpacing: "0.03em" }}
        >
          {["PROP", "SMART"].map((word, wi) => (
            <motion.span
              key={word}
              variants={{
                hidden: { opacity: 0, y: 70, skewY: 6 },
                visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
              }}
              className={wi === 0 ? "shimmer-heading" : "shimmer-heading-gold"}
              style={{ display: "inline-block", marginRight: wi === 0 ? "0.12em" : 0 }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle — char-by-char blur reveal */}
        <motion.div initial="hidden" animate={canAnimate ? "visible" : "hidden"} style={{ fontSize: "clamp(1.1rem,2.5vw,1.5rem)", color: "#c9d1e8", lineHeight: 1.6, marginBottom: "1rem", fontWeight: 300 }}>
          <SplitChar text="Pune's Premier Sole Selling & Real Estate Mandate Partner" delay={0.55} />
        </motion.div>

        {/* Body copy — word reveal */}
        <motion.p
          initial="hidden"
          animate={canAnimate ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04, delayChildren: 1.1 } } }}
          style={{ fontSize: "1rem", color: "rgba(201,209,232,0.65)", lineHeight: 1.85, marginBottom: "3rem", maxWidth: 640, margin: "0 auto 3rem" }}
        >
          {`We execute exclusive real estate sole selling mandates for Pune's most ambitious developers. From pre-launch strategy to final registration, our SalesOS™ platform ensures you partner with the top sole selling agency in the Pune real estate market.`
            .split(" ")
            .map((w, i) => (
              <motion.span
                key={i}
                variants={{ hidden: { opacity: 0, filter: "blur(4px)", y: 10 }, visible: { opacity: 1, filter: "blur(0px)", y: 0 } }}
                transition={{ duration: 0.6 }}
                style={{ display: "inline-block", marginRight: "0.25em" }}
              >
                {w}
              </motion.span>
            ))}
        </motion.p>

        {/* CTAs — magnetic + animated border glow */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={canAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.85, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", gap: "1.2rem", justifyContent: "center", flexWrap: "wrap" }}
        >
          <MagneticWrapper>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.07, boxShadow: "0 0 50px rgba(212,185,106,0.65), 0 0 100px rgba(212,185,106,0.2)" }}
              whileTap={{ scale: 0.95 }}
              style={{ padding: "1rem 2.8rem", borderRadius: "3rem", background: "linear-gradient(135deg,#d4b96a,#f5e1a4,#d4b96a)", backgroundSize: "200% auto", color: "#0a0f2c", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "0.08em", textDecoration: "none", boxShadow: "0 0 30px rgba(212,185,106,0.45)", display: "inline-block", transition: "background-position 0.5s" }}
              animate={{ backgroundPosition: ["0% center", "200% center", "0% center"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              PARTNER WITH US
            </motion.a>
          </MagneticWrapper>
          <MagneticWrapper>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.05, background: "rgba(212,185,106,0.16)", borderColor: "rgba(212,185,106,0.7)" }}
              whileTap={{ scale: 0.95 }}
              style={{ padding: "1rem 2.8rem", borderRadius: "3rem", border: "1px solid rgba(212,185,106,0.42)", background: "rgba(212,185,106,0.07)", color: "#d4b96a", fontWeight: 600, fontSize: "0.95rem", letterSpacing: "0.08em", textDecoration: "none", display: "inline-block" }}
            >
              OUR SERVICES ↓
            </motion.a>
          </MagneticWrapper>
        </motion.div>

        {/* Stats bar — staggered entrance with animated counters */}
        <motion.div
          initial="hidden"
          animate={canAnimate ? "visible" : "hidden"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 1.65 } } }}
          style={{ display: "flex", justifyContent: "center", gap: "2.5rem", marginTop: "5rem", flexWrap: "wrap" }}
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.85 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
              }}
              whileHover={{ scale: 1.08 }}
              style={{ textAlign: "center", cursor: "default" }}
            >
              {/* Animated divider line above */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 32 }}
                transition={{ delay: 2, duration: 0.5 }}
                style={{ height: 1, background: "linear-gradient(90deg,transparent,#d4b96a,transparent)", margin: "0 auto 0.6rem" }}
              />
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.1rem", fontWeight: 700, background: "linear-gradient(135deg,#d4b96a,#f5e1a4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                <AnimatedCounter end={s.end} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div style={{ color: "rgba(201,209,232,0.55)", fontSize: "0.76rem", letterSpacing: "0.12em", marginTop: "0.3rem", textTransform: "uppercase" }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", color: "rgba(212,185,106,0.5)", fontSize: "0.66rem", letterSpacing: "0.18em" }}
      >
        <span>SCROLL</span>
        <div style={{ width: 1, height: 44, background: "linear-gradient(to bottom,rgba(212,185,106,0.5),transparent)" }} />
      </motion.div>
    </section>
  );
}
