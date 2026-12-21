import React from "react";
import { motion } from "framer-motion";
import { useMotion3D } from "./MotionProvider.jsx";

/**
 * KineticText renders exact raw text wrapped word-by-word inside overflow:hidden
 * 3D flip-up masks, preserving verbatim text content and screen-reader semantics.
 */
export function KineticText({
  children,
  as: Component = "span",
  className = "",
  style,
  delay = 0,
  stagger = 0.045,
  immediate = false,
  ...rest
}) {
  const { reducedMotion } = useMotion3D();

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
    <Component className={`kvs-kinetic-text ${className}`} style={style} {...rest}>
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
                initial={{ y: "112%", rotateX: -38, opacity: 0 }}
                {...(immediate
                  ? {
                      animate: { y: "0%", rotateX: 0, opacity: 1 },
                    }
                  : {
                      whileInView: { y: "0%", rotateX: 0, opacity: 1 },
                      viewport: { once: true, amount: "some" },
                    })}
                transition={{
                  duration: 0.42,
                  delay: Math.min(wordDelay, 0.25),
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
