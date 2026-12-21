import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import WebGLErrorBoundary, { canUseWebGL } from "./WebGLErrorBoundary.jsx";
import { useMotion3D } from "./MotionProvider.jsx";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec3 uColorNavy;
  uniform vec3 uColorCyan;
  uniform vec3 uColorAmber;
  uniform vec3 uColorCoral;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm2(vec2 p) {
    float v = 0.55 * noise(p);
    p = p * 2.02 + vec2(1.7, 9.2);
    v += 0.35 * noise(p);
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 st = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 mouseOffset = (uMouse - 0.5) * 0.4;
    float t = uTime * 0.22;

    vec2 q = vec2(
      fbm2(st * 1.35 + vec2(0.0, t * 0.8) + mouseOffset * 0.55),
      fbm2(st * 1.35 + vec2(5.2, 1.3) - t * 0.5)
    );

    float f = fbm2(st * 1.55 + q * 1.45 + vec2(t * 0.35, -t * 0.25));

    float ribbon1 = smoothstep(0.24, 0.82, f);
    float ribbon2 = smoothstep(0.42, 0.9, fbm2(st * 2.0 - q * 1.1 + t * 0.4));

    vec3 col = mix(uColorNavy * 0.55, uColorNavy * 1.25, ribbon1);
    col = mix(col, uColorCyan * 0.95, pow(ribbon2, 1.8) * 0.68);
    col = mix(col, uColorAmber * 0.9, smoothstep(0.58, 0.95, f * ribbon2) * 0.45);
    col += uColorCoral * pow(max(0.0, ribbon1 * (1.0 - ribbon2)), 3.0) * 0.16;

    float distMouse = length(st - mouseOffset * vec2(aspect, 1.0));
    float spotlight = exp(-distMouse * 2.6) * 0.25;
    col += mix(uColorCyan, uColorAmber, 0.35) * spotlight;

    float vignette = 1.0 - smoothstep(0.35, 1.15, length(st));
    col *= mix(0.75, 1.08, vignette);

    gl_FragColor = vec4(col * uIntensity, 1.0);
  }
`;

function ShaderPlane({ theme = "navy", mouseRef, active }) {
  const { size } = useThree();
  const matRef = useRef();

  const palette = useMemo(() => {
    if (theme === "amber") {
      return {
        navy: new THREE.Color("#102247"),
        cyan: new THREE.Color("#38bdf8"),
        amber: new THREE.Color("#ff9933"),
        coral: new THREE.Color("#ff3e66"),
        intensity: 1.02,
      };
    }
    if (theme === "dark") {
      return {
        navy: new THREE.Color("#080c24"),
        cyan: new THREE.Color("#46dff0"),
        amber: new THREE.Color("#ff9933"),
        coral: new THREE.Color("#ff3e66"),
        intensity: 1.08,
      };
    }
    return {
      navy: new THREE.Color("#14284e"),
      cyan: new THREE.Color("#46dff0"),
      amber: new THREE.Color("#ff9933"),
      coral: new THREE.Color("#ff3e66"),
      intensity: 1.0,
    };
  }, [theme]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(1200, 800) },
      uColorNavy: { value: palette.navy },
      uColorCyan: { value: palette.cyan },
      uColorAmber: { value: palette.amber },
      uColorCoral: { value: palette.coral },
      uIntensity: { value: palette.intensity },
    }),
    [palette]
  );

  useFrame((_, delta) => {
    if (!matRef.current || !active) return;
    matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    matRef.current.uniforms.uResolution.value.set(size.width, size.height);
    matRef.current.uniforms.uMouse.value.lerp(mouseRef.current, 0.08);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export function AuroraShaderBackground({
  theme = "navy",
  className = "",
  style,
}) {
  const containerRef = useRef(null);
  const mouseRef = useRef(new THREE.Vector2(0.5, 0.5));
  const [visible, setVisible] = useState(true);
  const [webglOk, setWebglOk] = useState(false);
  const { reducedMotion } = useMotion3D();

  useEffect(() => {
    setWebglOk(canUseWebGL());
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && !document.hidden),
      { threshold: 0.01 }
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
    if (!visible) return undefined;
    const onMove = (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const nx = THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const ny = THREE.MathUtils.clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1);
      mouseRef.current.set(nx, ny);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [visible]);

  const cssFallback = (
    <div
      className={`kvs-aurora-fallback kvs-aurora-fallback--${theme} ${className}`}
      style={style}
      aria-hidden="true"
    />
  );

  if (!webglOk || reducedMotion) {
    return cssFallback;
  }

  return (
    <div
      ref={containerRef}
      className={`kvs-aurora-canvas-wrap ${className}`}
      style={style}
      aria-hidden="true"
    >
      <WebGLErrorBoundary fallback={cssFallback}>
        <Canvas
          dpr={[0.75, 1]}
          gl={{
            antialias: false,
            powerPreference: "high-performance",
            alpha: false,
          }}
          frameloop={visible ? "always" : "demand"}
          orthographic
          camera={{ position: [0, 0, 1], zoom: 1 }}
        >
          <ShaderPlane theme={theme} mouseRef={mouseRef} active={visible} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

export default AuroraShaderBackground;
