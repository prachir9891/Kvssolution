import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useMotion3D } from "./Motion3D/MotionProvider.jsx";

function PopupVideo({ videoSrc, handler }) {
  const { lockScroll, unlockScroll, reducedMotion } = useMotion3D();

  useEffect(() => {
    lockScroll();
    const onKeyDown = (e) => {
      if (e.key === "Escape") handler(e);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unlockScroll();
    };
  }, [lockScroll, unlockScroll, handler]);

  return (
    <div>
      <motion.div
        onClick={handler}
        className="mfp-bg mfp-ready"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 0.88 }}
        transition={{ duration: 0.28 }}
        style={{ backdropFilter: "blur(8px)" }}
      />
      <div
        className="mfp-wrap mfp-close-btn-in mfp-auto-cursor mfp-ready"
        tabIndex="-1"
        style={{ overflow: "hidden auto" }}
      >
        <div className="mfp-container mfp-s-ready mfp-iframe-holder">
          <motion.div
            className="mfp-content"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.86, rotateX: 8 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
          >
            <div
              className="mfp-iframe-scaler"
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 30px 70px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(70, 223, 240, 0.35)",
              }}
            >
              <button
                onClick={handler}
                title="Close (Esc)"
                type="button"
                className="mfp-close"
              >
                ×
              </button>
              <iframe
                title="video"
                className="mfp-iframe"
                src={videoSrc}
                frameBorder="0"
                allowFullScreen=""
              />
            </div>
          </motion.div>
          <div className="mfp-preloader">Loading...</div>
        </div>
      </div>
    </div>
  );
}

export default PopupVideo;
