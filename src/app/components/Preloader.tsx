"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check if we've already shown the preloader this session
    const hasLoaded = sessionStorage.getItem("ps_preloader_done");
    if (hasLoaded) {
      setTimeout(() => {
        setLoading(false);
        // Fire immediately so components know it's safe to animate
        window.dispatchEvent(new Event("preloader-done"));
      }, 0);
      return;
    }

    // Disable scroll while loading
    document.body.style.overflow = "hidden";
    
    const obj = { p: 0 };
    gsap.to(obj, {
      p: 100,
      duration: 2.2,
      ease: "power3.inOut",
      onUpdate: () => setProgress(Math.round(obj.p)),
      onComplete: () => {
        sessionStorage.setItem("ps_preloader_done", "true");
        setTimeout(() => {
          setLoading(false);
          document.body.style.overflow = "";
          // Dispatch event so Hero and other components can start their entry animations
          window.dispatchEvent(new Event("preloader-done"));
        }, 400);
      }
    });
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "#050810",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Logo Reveal */}
          <div style={{ overflow: "hidden", marginBottom: "2.5rem" }}>
             <motion.div
               initial={{ y: 60, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               style={{
                 fontFamily: "'Playfair Display', serif",
                 fontSize: "2.8rem",
                 fontWeight: 700,
                 letterSpacing: "0.15em",
               }}
               className="shimmer-heading-gold"
             >
               PROPSMART
             </motion.div>
          </div>

          {/* Progress Bar Container */}
          <div style={{ width: 240, height: 1, background: "rgba(255,255,255,0.1)", overflow: "hidden", position: "relative" }}>
             <div
               style={{ height: "100%", background: "#d4b96a", width: `${progress}%` }}
             />
          </div>

          {/* Percentage */}
          <div style={{ marginTop: "1.2rem", color: "rgba(212,185,106,0.8)", fontSize: "0.75rem", letterSpacing: "0.15em", fontVariantNumeric: "tabular-nums" }}>
            {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
