import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMotion3D } from "./Motion3D/MotionProvider.jsx";

function BackToTop({ className }) {
  const { reducedMotion } = useMotion3D();
  const [visible, setVisible] = useState(false);
  const progressCircleRef = useRef(null);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const shouldShow = y > window.innerHeight * 0.65;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));

      if (progressCircleRef.current) {
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const progress = Math.min(1, Math.max(0, y / maxScroll));
        progressCircleRef.current.style.strokeDashoffset = String(
          circumference * (1 - progress)
        );
        document.documentElement.style.setProperty(
          "--kvs-scroll-progress",
          String(progress)
        );
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [circumference]);

  const scrollUp = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={`back-to-top ${className || ""}`}
          style={{ display: "block" }}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, scale: 0.7, y: 16 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#"
            onClick={scrollUp}
            aria-label="Back to top"
            style={{ position: "relative", overflow: "visible" }}
          >
            <svg
              width="52"
              height="52"
              viewBox="0 0 52 52"
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%) rotate(-90deg)",
                pointerEvents: "none",
              }}
            >
              <circle
                cx="26"
                cy="26"
                r={radius}
                fill="none"
                stroke="rgba(70, 223, 240, 0.25)"
                strokeWidth="2.5"
              />
              <circle
                ref={progressCircleRef}
                cx="26"
                cy="26"
                r={radius}
                fill="none"
                stroke="#ff9933"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference}
              />
            </svg>
            <i className="fal fa-arrow-up" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default BackToTop;
