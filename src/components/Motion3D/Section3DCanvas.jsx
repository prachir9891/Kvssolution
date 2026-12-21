import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import WebGLErrorBoundary, { Fallback3DSculpture, canUseWebGL } from "./WebGLErrorBoundary.jsx";
import { useMotion3D } from "./MotionProvider.jsx";

function AccentSculpture({ variant = "shield", theme = "navy", pointerRef }) {
  const groupRef = useRef();
  const outerRingRef = useRef();
  const innerCoreRef = useRef();

  const colors =
    theme === "amber"
      ? { primary: "#ff9933", secondary: "#46dff0", core: "#2A4879" }
      : { primary: "#46dff0", secondary: "#ff9933", core: "#295ee4" };

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const px = pointerRef.current.x || 0;
    const py = pointerRef.current.y || 0;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        px * 0.45 + Math.sin(t * 0.35) * 0.25,
        Math.min(1, delta * 4)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -py * 0.32 + Math.cos(t * 0.3) * 0.15,
        Math.min(1, delta * 4)
      );
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.45;
      outerRingRef.current.rotation.x = Math.PI * 0.32 + Math.sin(t * 0.5) * 0.15;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = -t * 0.55;
      innerCoreRef.current.rotation.z = Math.sin(t * 0.4) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.25} floatIntensity={0.4}>
        <group ref={innerCoreRef}>
          {variant === "torus" ? (
            <mesh>
              <torusKnotGeometry args={[0.78, 0.24, 96, 20]} />
              <meshPhysicalMaterial
                color={colors.core}
                emissive={colors.primary}
                emissiveIntensity={0.42}
                metalness={0.85}
                roughness={0.16}
                clearcoat={1}
              />
            </mesh>
          ) : variant === "prism" ? (
            <mesh>
              <icosahedronGeometry args={[1.05, 1]} />
              <meshPhysicalMaterial
                color={colors.core}
                emissive={colors.primary}
                emissiveIntensity={0.35}
                metalness={0.78}
                roughness={0.18}
                wireframe={false}
                flatShading
              />
            </mesh>
          ) : (
            <mesh>
              <octahedronGeometry args={[1.05, 0]} />
              <meshPhysicalMaterial
                color={colors.core}
                emissive={colors.primary}
                emissiveIntensity={0.48}
                metalness={0.88}
                roughness={0.14}
                clearcoat={1}
              />
            </mesh>
          )}
        </group>

        <group ref={outerRingRef}>
          <mesh>
            <torusGeometry args={[1.55, 0.035, 16, 80]} />
            <meshStandardMaterial
              color={colors.primary}
              emissive={colors.primary}
              emissiveIntensity={0.8}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0.35, 0]}>
            <torusGeometry args={[1.82, 0.022, 12, 72]} />
            <meshStandardMaterial
              color={colors.secondary}
              emissive={colors.secondary}
              emissiveIntensity={0.75}
              metalness={0.8}
              roughness={0.22}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export function Section3DCanvas({
  variant = "shield",
  theme = "navy",
  className = "",
  style,
}) {
  const wrapRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  const [webglOk, setWebglOk] = useState(false);
  const { reducedMotion, isTouchDevice } = useMotion3D();

  useEffect(() => {
    setWebglOk(canUseWebGL());
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && !document.hidden),
      { threshold: 0.02 }
    );
    obs.observe(el);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      obs.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (isTouchDevice || reducedMotion || !visible) return;
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isTouchDevice, reducedMotion, visible]);

  if (!webglOk || reducedMotion) {
    return <Fallback3DSculpture variant={variant} className={className} />;
  }

  return (
    <div
      ref={wrapRef}
      className={`kvs-section-3d-canvas ${className}`}
      style={style}
      aria-hidden="true"
    >
      <WebGLErrorBoundary fallback={<Fallback3DSculpture variant={variant} className={className} />}>
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0, 4.8], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop={visible ? "always" : "demand"}
        >
          <ambientLight intensity={0.7} color="#cfe2ff" />
          <directionalLight position={[4, 5, 4]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-3, 2, 3]} intensity={1.6} color="#46dff0" />
          <pointLight position={[3, -2, 2]} intensity={1.4} color="#ff9933" />
          <AccentSculpture variant={variant} theme={theme} pointerRef={pointerRef} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

export default Section3DCanvas;
