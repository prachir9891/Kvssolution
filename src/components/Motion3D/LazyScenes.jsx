import React, { Suspense, lazy } from "react";
import { Fallback3DSculpture } from "./WebGLErrorBoundary.jsx";

const LazyAurora = lazy(() => import("./AuroraShaderBackground.jsx"));
const LazyPhone = lazy(() => import("./PhoneLocker3D.jsx"));
const LazySectionCanvas = lazy(() => import("./Section3DCanvas.jsx"));

export function AuroraShaderBackground(props) {
  return (
    <Suspense
      fallback={
        <div
          className={`kvs-aurora-fallback kvs-aurora-fallback--${props.theme || "navy"} ${props.className || ""}`}
          style={props.style}
          aria-hidden="true"
        />
      }
    >
      <LazyAurora {...props} />
    </Suspense>
  );
}

export function PhoneLocker3D(props) {
  return (
    <Suspense fallback={<Fallback3DSculpture variant="hero" className={props.className} />}>
      <LazyPhone {...props} />
    </Suspense>
  );
}

export function Section3DCanvas(props) {
  return (
    <Suspense fallback={<Fallback3DSculpture variant={props.variant || "shield"} className={props.className} />}>
      <LazySectionCanvas {...props} />
    </Suspense>
  );
}
