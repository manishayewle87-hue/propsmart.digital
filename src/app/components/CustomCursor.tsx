"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef    = useRef<HTMLDivElement>(null);
  const ringRef   = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || "ontouchstart" in window) return;
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let raf: number;
    let hovering = false;

    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = `${mx}px`; dot.style.top = `${my}px`;
      if (!show) setShow(true);
    };

    const lerp = () => {
      rx += (mx - rx) * 0.11; ry += (my - ry) * 0.11;
      ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
      raf = requestAnimationFrame(lerp);
    };

    const enter = () => {
      hovering = true;
      dot.style.transform  = "translate(-50%,-50%) scale(0)";
      ring.style.width     = "58px"; ring.style.height = "58px";
      ring.style.borderColor = "rgba(212,185,106,0.9)";
      ring.style.background  = "rgba(212,185,106,0.07)";
    };
    const leave = () => {
      hovering = false;
      dot.style.transform  = "translate(-50%,-50%) scale(1)";
      ring.style.width     = "38px"; ring.style.height = "38px";
      ring.style.borderColor = "rgba(212,185,106,0.45)";
      ring.style.background  = "transparent";
    };
    const down  = () => { ring.style.transform = "translate(-50%,-50%) scale(0.75)"; };
    const up    = () => { ring.style.transform = "translate(-50%,-50%) scale(1)"; };
    const hide  = () => setShow(false);
    const unhide= () => setShow(true);

    const attach = () => {
      document.querySelectorAll("a,button,[data-cursor]").forEach(el => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });
    };

    document.addEventListener("mousemove", move);
    document.addEventListener("mousedown", down);
    document.addEventListener("mouseup",   up);
    document.addEventListener("mouseleave", hide);
    document.addEventListener("mouseenter", unhide);
    raf = requestAnimationFrame(lerp);

    // Attach after short delay so all DOM is ready
    const t = setTimeout(attach, 500);

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mousedown", down);
      document.removeEventListener("mouseup",   up);
      document.removeEventListener("mouseleave", hide);
      document.removeEventListener("mouseenter", unhide);
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  const base: React.CSSProperties = {
    position: "fixed",
    pointerEvents: "none",
    zIndex: 99999,
    transform: "translate(-50%,-50%)",
    opacity: show ? 1 : 0,
    transition: "opacity 0.3s",
  };

  return (
    <>
      {/* Inner dot — follows instantly */}
      <div
        ref={dotRef}
        style={{
          ...base,
          width: 8, height: 8,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#d4b96a,#f5e1a4)",
          boxShadow: "0 0 8px rgba(212,185,106,0.6)",
          transition: "opacity 0.3s, transform 0.2s cubic-bezier(0.23,1,0.32,1)",
          zIndex: 99999,
        }}
      />
      {/* Outer ring — lags behind with lerp */}
      <div
        ref={ringRef}
        style={{
          ...base,
          width: 38, height: 38,
          borderRadius: "50%",
          border: "1.5px solid rgba(212,185,106,0.45)",
          background: "transparent",
          transition: "opacity 0.3s, width 0.35s cubic-bezier(0.23,1,0.32,1), height 0.35s cubic-bezier(0.23,1,0.32,1), border-color 0.3s, background 0.3s, transform 0.3s cubic-bezier(0.23,1,0.32,1)",
          zIndex: 99998,
        }}
      />
    </>
  );
}
