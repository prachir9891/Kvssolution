import React, { useEffect, useState } from "react";
import ScrollToTop from "./ScrollToTop.jsx";
import { Outlet } from "react-router-dom";
import CustomCursor3D from "../Motion3D/CustomCursor3D.jsx";
import PortalTransition3D from "../Motion3D/PortalTransition3D.jsx";

function Layout() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const baseStyle = {
    position: "fixed",
    right: isMobile ? "20px" : "30px",
    width: isMobile ? "48px" : "56px",
    height: isMobile ? "48px" : "56px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  };

  return (
    <>
      <CustomCursor3D />
      <div className="kvs-scroll-progress-bar" aria-hidden="true">
        <div className="kvs-scroll-progress-fill" />
      </div>
      <ScrollToTop />
      <PortalTransition3D>
        <Outlet />
      </PortalTransition3D>

      {/* 📞 CALL */}
      <a
        href="tel:+919739694929"
        aria-label="Call KVS Solutions"
        className="kvs-floating-orb kvs-floating-orb--call"
        style={{
          ...baseStyle,
          bottom: isMobile ? "80px" : "100px",
          backgroundColor: "#295ee4ff",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          style={{
            width: isMobile ? "22px" : "26px",
            height: isMobile ? "22px" : "26px",
            fill: "#fff",
          }}
        >
          <path d="M391.1 351.1c-20.4 0-40.6-3.2-59.9-9.4-9.2-2.9-19.2-.7-26.2 6.3l-37.8 28.6c-43.4-22.7-79.1-58.4-101.8-101.8l28.6-37.8c7-7 9.2-17 6.3-26.2-6.2-19.3-9.4-39.5-9.4-59.9 0-14.3-11.6-25.9-25.9-25.9H119c-14.3 0-25.9 11.6-25.9 25.9 0 155.6 126.1 281.7 281.7 281.7 14.3 0 25.9-11.6 25.9-25.9v-46.2c0-14.3-11.6-25.9-25.6-25.9z" />
        </svg>
      </a>

      {/* 💬 WHATSAPP */}
      <a
        href="https://wa.me/+919739694929"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp KVS Solutions"
        className="kvs-floating-orb kvs-floating-orb--wa"
        style={{
          ...baseStyle,
          bottom: isMobile ? "20px" : "30px",
          backgroundColor: "#25D366",
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          style={{
            width: isMobile ? "22px" : "26px",
            height: isMobile ? "22px" : "26px",
          }}
        />
      </a>
    </>
  );
}

export default Layout;
