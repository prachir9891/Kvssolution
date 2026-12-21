import React from "react";

export function canUseWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Fallback rendered cleanly
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

export function Fallback3DSculpture({ variant = "hero", className = "" }) {
  return (
    <div
      className={`kvs-3d-fallback kvs-3d-fallback--${variant} ${className}`}
      aria-hidden="true"
    >
      <div className="kvs-fallback-ring kvs-fallback-ring--outer" />
      <div className="kvs-fallback-ring kvs-fallback-ring--inner" />
      <div className="kvs-fallback-core">
        <svg viewBox="0 0 120 140" className="kvs-fallback-shield">
          <defs>
            <linearGradient id="kvsShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#46dff0" />
              <stop offset="55%" stopColor="#2A4879" />
              <stop offset="100%" stopColor="#ff9933" />
            </linearGradient>
          </defs>
          <path
            d="M60 8 L108 26 V64 C108 97 86 121 60 132 C34 121 12 97 12 64 V26 Z"
            fill="rgba(14, 17, 51, 0.72)"
            stroke="url(#kvsShieldGrad)"
            strokeWidth="3.5"
          />
          <rect
            x="43"
            y="60"
            width="34"
            height="28"
            rx="6"
            fill="rgba(70, 223, 240, 0.18)"
            stroke="#46dff0"
            strokeWidth="2.5"
          />
          <path
            d="M49 60 V51 A11 11 0 0 1 71 51 V60"
            fill="none"
            stroke="#ff9933"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="60" cy="74" r="3.5" fill="#46dff0" />
        </svg>
      </div>
    </div>
  );
}

export default WebGLErrorBoundary;
