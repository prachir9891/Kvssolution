import React from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useMotion3D } from "./MotionProvider.jsx";

export function PortalTransition3D({ children }) {
  const location = useLocation();
  const { reducedMotion } = useMotion3D();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={location.pathname}
      className="kvs-route-stage"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default PortalTransition3D;
