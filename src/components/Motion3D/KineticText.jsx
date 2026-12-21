import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useMotion3D } from "./MotionProvider.jsx";

/**
 * KineticText renders exact raw text wrapped word-by-word with a clean 3D
 * entrance triggered reliably from the outer container (never clipped hidden).
 */
export function KineticText({
  children,
  as: Component = "span",
  className = "",
  style,
  delay = 0,
  stagger = 0.035,
  immediate = false,
  ...rest
}) {
  const { reducedMotion } = useMotion3D();
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 0 });
  const [revealed, setRevealed] = useState(Boolean(immediate));

  useEffect(() => {
    if (immediate || inView || revealed) {
      setRevealed(true);
      return;
    }
    const check = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 60) {
        setRevealed(true);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [immediate, inView, revealed]);

  if (reducedMotion || typeof children !== "string") {
    return (
      <Component className={className} style={style} {...rest}>
        {children}
      </Component>
    );
  }

  const tokens = children.split(/(\s+)/);
  let wordIndex = 0;

  return (
    <Component
      ref={containerRef}
      className={`kvs-kinetic-text ${className}`}
      style={style}
      {...rest}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="kvs-kinetic-visual">
        {tokens.map((token, idx) => {
          if (/^\s+$/.test(token)) {
            return <React.Fragment key={`ws-${idx}`}>{token}</React.Fragment>;
          }
          const currentIdx = wordIndex++;
          const wordDelay = delay + currentIdx * stagger;
          return (
            <span key={`w-${idx}`} className="kvs-kinetic-mask">
              <motion.span
                className="kvs-kinetic-word"
                initial={{ y: 14, rotateX: -20, opacity: 0 }}
                animate={
                  revealed
                    ? { y: 0, rotateX: 0, opacity: 1 }
                    : { y: 14, rotateX: -20, opacity: 0 }
                }
                transition={{
                  duration: 0.36,
                  delay: revealed ? Math.min(wordDelay, 0.2) : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {token}
              </motion.span>
            </span>
          );
        })}
      </span>
    </Component>
  );
}

export default KineticText;
