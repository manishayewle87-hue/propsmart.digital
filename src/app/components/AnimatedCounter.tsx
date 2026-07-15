"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

interface Props {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export default function AnimatedCounter({ end, prefix = "", suffix = "", duration = 2.2 }: Props) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const obj = useRef({ val: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = spanRef.current;
    if (!el) return;

    // Determine if integer or needs decimals
    const isInt = Number.isInteger(end);

    const tween = gsap.to(obj.current, {
      val: end,
      duration,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate() {
        el.textContent = `${prefix}${isInt ? Math.round(obj.current.val) : obj.current.val.toFixed(1)}${suffix}`;
      },
    });

    return () => { tween.kill(); };
  }, [end, prefix, suffix, duration]);

  return <span ref={spanRef}>{prefix}0{suffix}</span>;
}
