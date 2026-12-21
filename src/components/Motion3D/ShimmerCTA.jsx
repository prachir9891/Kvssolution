import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMotion3D } from "./MotionProvider.jsx";

export function ShimmerCTA({
  children,
  className = "",
  strength = 0.28,
  as: Component = "div",
  style,
  ...rest
}) {
  const ref = useRef(null);
  const { reducedMotion, isTouchDevice } = useMotion3D();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    if (reducedMotion || isTouchDevice || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({
      x: Math.max(-10, Math.min(10, dx)),
      y: Math.max(-8, Math.min(8, dy)),
    });
  };

  const onLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      className={`kvs-magnetic-wrap ${className}`}
      data-cursor="button"
      style={{ display: "inline-block", ...style }}
      animate={reducedMotion ? undefined : { x: offset.x, y: offset.y }}
      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 360, damping: 22, mass: 0.5 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      <Component className="kvs-shimmer-inner">{children}</Component>
    </motion.div>
  );
}

export default ShimmerCTA;
