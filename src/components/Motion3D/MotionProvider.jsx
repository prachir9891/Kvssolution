import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";

const MotionContext = createContext({
  reducedMotion: false,
  isTouchDevice: false,
  lockScroll: () => {},
  unlockScroll: () => {},
});

export function useMotion3D() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const lockCountRef = useRef(0);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchMq = window.matchMedia("(pointer: coarse)");

    const updatePrefs = () => {
      setReducedMotion(motionMq.matches);
      setIsTouchDevice(touchMq.matches);
    };
    updatePrefs();

    motionMq.addEventListener?.("change", updatePrefs);
    touchMq.addEventListener?.("change", updatePrefs);
    return () => {
      motionMq.removeEventListener?.("change", updatePrefs);
      touchMq.removeEventListener?.("change", updatePrefs);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.classList.add("kvs-reduced-motion");
      return () => {
        document.documentElement.classList.remove("kvs-reduced-motion");
      };
    }
    return undefined;
  }, [reducedMotion]);

  const contextValue = useMemo(
    () => ({
      reducedMotion,
      isTouchDevice,
      lockScroll: () => {
        lockCountRef.current += 1;
        if (lockCountRef.current === 1) {
          document.documentElement.style.overflowY = "hidden";
        }
      },
      unlockScroll: () => {
        lockCountRef.current = Math.max(0, lockCountRef.current - 1);
        if (lockCountRef.current === 0) {
          document.documentElement.style.overflowY = "";
        }
      },
    }),
    [reducedMotion, isTouchDevice]
  );

  return (
    <MotionConfig reducedMotion="user">
      <MotionContext.Provider value={contextValue}>
        {children}
      </MotionContext.Provider>
    </MotionConfig>
  );
}

export default MotionProvider;
