import React from "react";
import { motion } from "framer-motion";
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
  if (reducedMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  const initial =
    direction === "left"
      ? { opacity: 0, x: -20 }
      : direction === "right"
      ? { opacity: 0, x: 20 }
      : { opacity: 0, y: 20 };

  return (
    <motion.div
      className={className}
      style={style}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35, delay: Math.min(delay, 0.12), ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default VelocityParallax;
