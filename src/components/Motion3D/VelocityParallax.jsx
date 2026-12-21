import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useMotion3D } from "./MotionProvider.jsx";

/**
 * Lightweight GPU-only wrapper — zero per-frame JS scroll listeners so
 * page scrolling stays at pure native 60fps/120fps compositor speed.
 */
export function VelocityParallax({
  children,
  className = "",
  style,
}) {
  return (
    <div className={`kvs-parallax-stage ${className}`} style={style}>
      <div className="kvs-parallax-plane">{children}</div>
    </div>
  );
}

export function Reveal3D({
  children,
  className = "",
  delay = 0,
  direction = "up",
  style,
}) {
  const { reducedMotion } = useMotion3D();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0 });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reducedMotion || inView || revealed) {
      setRevealed(true);
      return;
    }
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 80) {
        setRevealed(true);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [reducedMotion, inView, revealed]);

  if (reducedMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const initial =
    direction === "left"
      ? { opacity: 0, x: -16 }
      : direction === "right"
      ? { opacity: 0, x: 16 }
      : { opacity: 0, y: 14 };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={initial}
      animate={revealed ? { opacity: 1, x: 0, y: 0 } : initial}
      transition={{
        duration: 0.32,
        delay: revealed ? Math.min(delay, 0.1) : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export default VelocityParallax;
