"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show after user scrolls 50% of first viewport
      setVisible(!dismissed && window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="sticky-cta"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        >
          <p className="sticky-cta-text">
            <strong>Ready to accelerate your project sales?</strong>{" "}
            Partner with India's #1 exclusive mandate specialist.
          </p>
          <div className="sticky-cta-buttons">
            <a href="#contact" className="sticky-cta-btn-primary">
              SCHEDULE CONSULTATION
            </a>
            <a href="#contact" className="sticky-cta-btn-secondary">
              REQUEST PROPOSAL
            </a>
          </div>
          <button
            className="sticky-cta-close"
            onClick={() => setDismissed(true)}
            aria-label="Close banner"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
