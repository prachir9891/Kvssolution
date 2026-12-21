import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

function CounterUpCom({ endValue = 0, sectionSelect }) {
  const [showCount, setShowCountValue] = useState(false);
  const spanRef = useRef(null);

  useEffect(() => {
    if (showCount) return undefined;
    const target = (sectionSelect && document.getElementById(sectionSelect)) || spanRef.current;
    if (!target) return undefined;

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShowCountValue(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(target);
      return () => observer.disconnect();
    }

    const onScroll = () => {
      const rect = target.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.9) {
        setShowCountValue(true);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sectionSelect, showCount]);

  return (
    <span ref={spanRef}>
      {showCount ? <CountUp delay={0} duration={2.4} end={Number(endValue)} /> : 0}
    </span>
  );
}

export default CounterUpCom;
