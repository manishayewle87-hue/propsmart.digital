"use client";
import { useRef, ReactNode, CSSProperties } from "react";

interface TiltCardProps {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

export default function TiltCard({ children, style, className, maxTilt = 14, glare = true }: TiltCardProps) {
  const cardRef  = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r  = el.getBoundingClientRect();
    const x  = (e.clientX - r.left) / r.width  - 0.5;
    const y  = (e.clientY - r.top)  / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * maxTilt}deg) rotateY(${x * maxTilt}deg) translateZ(10px) scale3d(1.02,1.02,1.02)`;
    if (glare && glareRef.current) {
      const gx = ((e.clientX - r.left) / r.width)  * 100;
      const gy = ((e.clientY - r.top)  / r.height) * 100;
      glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(212,185,106,0.18), transparent 65%)`;
    }
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1,1,1)";
    if (glare && glareRef.current) glareRef.current.style.background = "transparent";
  };

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        ...style,
        transformStyle: "preserve-3d",
        willChange: "transform",
        transition: "transform 0.12s ease-out",
        position: "relative",
      }}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          style={{
            position: "absolute", inset: 0,
            borderRadius: "inherit",
            pointerEvents: "none",
            transition: "background 0.25s ease",
            zIndex: 10,
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
