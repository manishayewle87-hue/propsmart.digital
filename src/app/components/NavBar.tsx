"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#projects", label: "Mandates" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
];

export default function NavBar() {
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 100,
        transition: "background 0.4s ease, box-shadow 0.4s ease",
        background: scrolled ? "rgba(10,15,44,0.97)" : "rgba(10,15,44,0.6)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        boxShadow: scrolled ? "0 2px 30px rgba(0,0,0,0.5)" : "none",
        borderBottom: scrolled ? "1px solid rgba(212,185,106,0.15)" : "none",
      }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72,
        }}
      >
        {/* Logo */}
        <Link href="#hero" style={{ textDecoration: "none" }}>
          <motion.span
            whileHover={{ scale: 1.03 }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.6rem",
              fontWeight: 700,
              background: "linear-gradient(135deg,#d4b96a,#f5e1a4,#d4b96a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "0.05em",
            }}
          >
            PROPSMART
          </motion.span>
        </Link>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  color: "#c9d1e8",
                  textDecoration: "none",
                  fontSize: "0.92rem",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  transition: "color 0.25s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#d4b96a")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#c9d1e8")}
              >
                {link.label}
              </Link>
            ))}
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.05, boxShadow: "0 0 28px rgba(212,185,106,0.5)" }}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: "0.5rem 1.4rem",
                borderRadius: "2rem",
                background: "linear-gradient(135deg,#d4b96a,#f5e1a4)",
                color: "#0a0f2c",
                fontWeight: 700,
                fontSize: "0.85rem",
                textDecoration: "none",
                letterSpacing: "0.06em",
                boxShadow: "0 0 20px rgba(212,185,106,0.3)",
              }}
            >
              PARTNER WITH US
            </motion.a>
          </div>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            style={{
              background: "none",
              border: "1px solid rgba(212,185,106,0.3)",
              borderRadius: "0.5rem",
              cursor: "pointer",
              color: "#d4b96a",
              fontSize: "1.3rem",
              width: 42,
              height: 42,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {open ? "✕" : "☰"}
          </button>
        )}
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && isMobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: "rgba(10,15,44,0.99)",
              overflow: "hidden",
              borderTop: "1px solid rgba(212,185,106,0.12)",
            }}
          >
            <div style={{ padding: "1rem 2rem 2rem" }}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "block",
                    color: "#c9d1e8",
                    textDecoration: "none",
                    fontSize: "1.05rem",
                    padding: "0.9rem 0",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    fontWeight: 500,
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                style={{
                  display: "inline-block",
                  marginTop: "1.25rem",
                  padding: "0.7rem 1.8rem",
                  borderRadius: "2rem",
                  background: "linear-gradient(135deg,#d4b96a,#f5e1a4)",
                  color: "#0a0f2c",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                }}
              >
                GET IN TOUCH
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
