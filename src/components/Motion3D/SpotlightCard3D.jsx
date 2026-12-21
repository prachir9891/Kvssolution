import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useMotion3D } from "./MotionProvider.jsx";

export function BorderBeam({ className = "", active = false }) {
  return (
    <div
      className={`kvs-border-beam ${active ? "is-always" : ""} ${className}`}
      aria-hidden="true"
    />
  );
}

export function SpotlightCard3D({
  children,
  className = "",
  style,
  maxTilt = 10,
  spotlightColor = "rgba(70, 223, 240, 0.22)",
  beam = true,
  beamAlways = false,
  revealDelay = 0,
  revealDirection = "up",
  disableReveal = false,
  onClick,
  ...rest
}) {
  const cardRef = useRef(null);
  const { reducedMotion, isTouchDevice } = useMotion3D();

  const handleMouseMove = (e) => {
    if (reducedMotion || isTouchDevice || !cardRef.current) return;
    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * maxTilt * 2;
    const rx = -(y - 0.5) * maxTilt * 2;

    el.classList.add("is-hovered");
    el.style.setProperty("--kvs-gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--kvs-gy", `${(y * 100).toFixed(1)}%`);
    el.style.transform = `perspective(1050px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(
      2
    )}deg) translateZ(8px)`;
    el.style.boxShadow = `${(-ry * 1.6).toFixed(1)}px ${(rx * 1.6 + 18).toFixed(
      1
    )}px 42px rgba(14, 17, 51, 0.2), 0 8px 24px rgba(41, 94, 228, 0.14)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.classList.remove("is-hovered");
    el.style.transform = "";
    el.style.boxShadow = "";
  };

  const initialOffset =
    revealDirection === "left"
      ? { x: -22, y: 14 }
      : revealDirection === "right"
      ? { x: 22, y: 14 }
      : { y: 20 };

  return (
    <motion.div
      ref={cardRef}
      className={`kvs-spotlight-card ${className}`}
      data-cursor="card"
      style={{
        ...style,
        "--kvs-spotlight-color": spotlightColor,
      }}
      initial={reducedMotion || disableReveal ? false : { opacity: 0, ...initialOffset }}
      whileInView={
        reducedMotion || disableReveal ? undefined : { opacity: 1, x: 0, y: 0 }
      }
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.36,
        delay: Math.min(revealDelay, 0.12),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      {...rest}
    >
      {beam && <BorderBeam active={beamAlways} />}
      <div className="kvs-card-spotlight-layer" aria-hidden="true" />
      <div className="kvs-card-depth-inner">{children}</div>
    </motion.div>
  );
}

export default SpotlightCard3D;
