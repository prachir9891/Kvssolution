import React, { useEffect, useRef } from "react";
import { useMotion3D } from "./MotionProvider.jsx";

export function CustomCursor3D() {
  const { reducedMotion, isTouchDevice } = useMotion3D();
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || isTouchDevice) return;
    if (window.matchMedia("(pointer: fine)").matches === false) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;
    let visible = false;

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const loop = () => {
      const dx = mx - rx;
      const dy = my - ry;
      rx += dx * 0.22;
      ry += dy * 0.22;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = requestAnimationFrame(loop);
      } else {
        rx = mx;
        ry = my;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
        rafId = 0;
      }
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;

      const target = e.target;
      if (target && target.closest) {
        const isAction = target.closest(
          "a, button, .main-btn, .login-btn, [role='button'], .accrodion-title, .slick-arrow"
        );
        const isCard = target.closest("[data-cursor='card'], .kvs-spotlight-card, .team-card");
        if (isAction) {
          ring.dataset.mode = "action";
          dot.dataset.mode = "action";
        } else if (isCard) {
          ring.dataset.mode = "card";
          dot.dataset.mode = "card";
        } else {
          ring.dataset.mode = "";
          dot.dataset.mode = "";
        }
      }
      startLoop();
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onDown = () => {
      ring.classList.add("is-pressed");
    };
    const onUp = () => {
      ring.classList.remove("is-pressed");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion, isTouchDevice]);

  if (reducedMotion || isTouchDevice) return null;

  return (
    <>
      <div ref={ringRef} className="kvs-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="kvs-cursor-dot" aria-hidden="true" />
    </>
  );
}

export default CustomCursor3D;
