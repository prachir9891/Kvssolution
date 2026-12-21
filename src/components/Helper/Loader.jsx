import React from "react";

function Loader() {
  return (
    <>
      <div className="kvs-vault-shutter kvs-vault-shutter--left" />
      <div className="kvs-vault-shutter kvs-vault-shutter--right" />
      <div className="kvs-vault-core">
        <div className="kvs-vault-ring kvs-vault-ring--1" />
        <div className="kvs-vault-ring kvs-vault-ring--2" />
        <div className="kvs-vault-ring kvs-vault-ring--3" />
        <svg viewBox="0 0 120 140" className="kvs-vault-shield" aria-hidden="true">
          <defs>
            <linearGradient id="kvsLoaderShield" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#46dff0" />
              <stop offset="55%" stopColor="#295ee4" />
              <stop offset="100%" stopColor="#ff9933" />
            </linearGradient>
          </defs>
          <path
            d="M60 10 L106 28 V65 C106 96 85 119 60 130 C35 119 14 96 14 65 V28 Z"
            fill="rgba(11, 18, 48, 0.88)"
            stroke="url(#kvsLoaderShield)"
            strokeWidth="4"
          />
          <rect
            x="43"
            y="61"
            width="34"
            height="28"
            rx="6"
            fill="rgba(70, 223, 240, 0.2)"
            stroke="#46dff0"
            strokeWidth="2.5"
          />
          <path
            d="M49 61 V52 A11 11 0 0 1 71 52 V61"
            fill="none"
            stroke="#ff9933"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="60" cy="75" r="3.5" fill="#46dff0" />
        </svg>
      </div>
    </>
  );
}

export default Loader;
