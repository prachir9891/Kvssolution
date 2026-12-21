import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import WebGLErrorBoundary, { Fallback3DSculpture, canUseWebGL } from "./WebGLErrorBoundary.jsx";
import { useMotion3D } from "./MotionProvider.jsx";

function createScreenCanvasTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;

  const draw = (time) => {
    const w = canvas.width;
    const h = canvas.height;
    const cycle = (Math.sin(time * 0.72) + 1) * 0.5;
    const isUnlocked = cycle > 0.48;
    const blend = THREE.MathUtils.smoothstep(cycle, 0.35, 0.65);

    const r = Math.round(THREE.MathUtils.lerp(255, 70, blend));
    const g = Math.round(THREE.MathUtils.lerp(82, 223, blend));
    const b = Math.round(THREE.MathUtils.lerp(102, 240, blend));
    const accent = `rgb(${r}, ${g}, ${b})`;
    const accentSoft = `rgba(${r}, ${g}, ${b}, 0.22)`;
    const accentGlow = `rgba(${r}, ${g}, ${b}, 0.52)`;

    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, "#08102a");
    bgGrad.addColorStop(0.5, "#10234d");
    bgGrad.addColorStop(1, "#09132e");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(70, 223, 240, 0.06)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
    ctx.beginPath();
    ctx.roundRect(88, 17, 80, 14, 7);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(102, 24, 3, 0, Math.PI * 2);
    ctx.fill();

    const cx = w * 0.5;
    const cy = h * 0.42;
    const radGrad = ctx.createRadialGradient(cx, cy, 6, cx, cy, 110);
    radGrad.addColorStop(0, accentGlow);
    radGrad.addColorStop(0.5, accentSoft);
    radGrad.addColorStop(1, "rgba(8, 16, 42, 0)");
    ctx.fillStyle = radGrad;
    ctx.fillRect(0, cy - 115, w, 230);

    for (let i = 0; i < 3; i++) {
      const pulse = (time * 0.45 + i * 0.33) % 1;
      const radius = 32 + pulse * 67;
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(1 - pulse) * 0.45})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(time * 0.4);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.2;
    ctx.setLineDash([14, 8, 5, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, 67, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, -48);
    ctx.lineTo(39, -32);
    ctx.lineTo(39, 4);
    ctx.quadraticCurveTo(39, 33, 0, 52);
    ctx.quadraticCurveTo(-39, 33, -39, 4);
    ctx.lineTo(-39, -32);
    ctx.closePath();
    ctx.fillStyle = "rgba(10, 22, 54, 0.85)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = accent;
    ctx.stroke();

    const shackleLift = isUnlocked ? -5.5 * blend : 0;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, -7 + shackleLift, 10, Math.PI, 0, false);
    if (!isUnlocked) {
      ctx.lineTo(10, 2);
    }
    ctx.moveTo(-10, -7 + shackleLift);
    ctx.lineTo(-10, 2);
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(-14.5, 0, 29, 22, 5);
    ctx.fill();

    ctx.fillStyle = "#08102a";
    ctx.beginPath();
    ctx.arc(0, 9, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-1.5, 10, 3, 6);
    ctx.restore();

    const barY = 360;
    for (let i = 0; i < 4; i++) {
      const bx = 38 + i * 48;
      const activeBar = i <= Math.floor(blend * 3.9);
      ctx.fillStyle = activeBar ? accent : "rgba(255,255,255,0.12)";
      ctx.beginPath();
      ctx.roundRect(bx, barY, 36, 8, 4);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    ctx.beginPath();
    ctx.roundRect(32, 390, w - 64, 63, 11);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 45; x <= w - 45; x += 6) {
      const wave = Math.sin(x * 0.07 + time * 2.8) * 9 * Math.cos(x * 0.03 - time);
      const y = 421 + wave;
      if (x === 45) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    texture.needsUpdate = true;
  };

  draw(0);
  return { texture, draw };
}

function ConstellationLattice({ count = 36 }) {
  const pointsRef = useRef();
  const linesRef = useRef();

  const { positions, linePositions } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 5) * 0.4;
      const radius = 2.1 + (i % 4) * 0.52;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = ((i % 9) - 4) * 0.48;
      pos[i * 3 + 2] = Math.sin(angle) * radius * 0.72 - 0.35;
    }

    const segments = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 1.95) {
          segments.push(
            pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2],
            pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]
          );
        }
      }
    }

    return {
      positions: pos,
      linePositions: new Float32Array(segments),
    };
  }, [count]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.09;
      pointsRef.current.rotation.z = Math.sin(t * 0.25) * 0.08;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = t * 0.09;
      linesRef.current.rotation.z = Math.sin(t * 0.25) * 0.08;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#46dff0"
          size={0.075}
          sizeAttenuation
          transparent
          opacity={0.85}
        />
      </points>
      {linePositions.length > 0 && (
        <lineSegments ref={linesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={linePositions.length / 3}
              array={linePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#295ee4"
            transparent
            opacity={0.28}
          />
        </lineSegments>
      )}
    </group>
  );
}

function PhoneSculptureRig({ scrollProgressRef, pointerRef, isMobile }) {
  const rootRef = useRef();
  const phoneRef = useRef();
  const ringOuterRef = useRef();
  const ringInnerRef = useRef();
  const shieldSatRef = useRef();
  const keySatRef = useRef();
  const screenTimerRef = useRef(0);

  const screen = useMemo(() => createScreenCanvasTexture(), []);

  useEffect(() => {
    return () => {
      screen.texture.dispose();
    };
  }, [screen]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const scroll = scrollProgressRef.current || 0;
    const px = pointerRef.current.x || 0;
    const py = pointerRef.current.y || 0;

    // Throttle 2D canvas screen redraws to ~12fps to keep GPU texture uploads negligible
    screenTimerRef.current += delta;
    if (screenTimerRef.current >= 0.08) {
      screenTimerRef.current = 0;
      screen.draw(t);
    }

    if (rootRef.current) {
      const targetRotY = px * 0.42 + scroll * 0.85;
      const targetRotX = -py * 0.28 + scroll * 0.25;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 5)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 5)
      );
      const targetScale = 1 + scroll * 0.14;
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, Math.min(1, delta * 5))
      );
    }

    if (phoneRef.current) {
      phoneRef.current.rotation.y = Math.sin(t * 0.65) * 0.22 - 0.18;
      phoneRef.current.rotation.z = Math.cos(t * 0.5) * 0.04;
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z = t * 0.35;
      ringOuterRef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.4) * 0.12;
      ringOuterRef.current.scale.setScalar(1 + scroll * 0.22);
    }

    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z = -t * 0.48;
      ringInnerRef.current.rotation.y = Math.PI * 0.24 + Math.cos(t * 0.45) * 0.14;
      ringInnerRef.current.scale.setScalar(1 + scroll * 0.15);
    }

    if (shieldSatRef.current) {
      const a = t * 0.85;
      const r = 1.95 + scroll * 0.3;
      shieldSatRef.current.position.set(
        Math.cos(a) * r,
        Math.sin(a * 1.3) * 0.65 + 0.3,
        Math.sin(a) * r * 0.7
      );
      shieldSatRef.current.rotation.y = -a + Math.PI * 0.5;
    }

    if (keySatRef.current) {
      const a = t * 0.75 + Math.PI;
      const r = 1.85 + scroll * 0.3;
      keySatRef.current.position.set(
        Math.cos(a) * r,
        Math.cos(a * 1.2) * 0.7 - 0.25,
        Math.sin(a) * r * 0.7
      );
      keySatRef.current.rotation.z = t * 0.9;
      keySatRef.current.rotation.y = a;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.08, 0]}>
      <Float speed={2.1} rotationIntensity={0.18} floatIntensity={0.45}>
        <group ref={phoneRef}>
          <RoundedBox args={[1.48, 2.94, 0.17]} radius={0.14} smoothness={4}>
            <meshPhysicalMaterial
              color="#1b2d56"
              metalness={0.86}
              roughness={0.18}
              clearcoat={0.9}
              clearcoatRoughness={0.1}
              reflectivity={0.95}
            />
          </RoundedBox>

          <RoundedBox args={[1.51, 2.97, 0.11]} radius={0.145} smoothness={4}>
            <meshStandardMaterial
              color="#5873a8"
              metalness={0.92}
              roughness={0.2}
            />
          </RoundedBox>

          <mesh position={[0, 0, 0.088]}>
            <planeGeometry args={[1.34, 2.78]} />
            <meshStandardMaterial
              map={screen.texture}
              emissiveMap={screen.texture}
              emissive="#ffffff"
              emissiveIntensity={0.45}
              roughness={0.12}
              metalness={0.15}
            />
          </mesh>

          <RoundedBox args={[1.38, 2.82, 0.015]} radius={0.11} smoothness={3} position={[0, 0, 0.092]}>
            <meshPhysicalMaterial
              color="#ffffff"
              transparent
              opacity={0.12}
              roughness={0.05}
              metalness={0.1}
              clearcoat={1}
            />
          </RoundedBox>

          <RoundedBox args={[0.48, 0.62, 0.06]} radius={0.08} smoothness={3} position={[-0.36, 0.94, -0.095]}>
            <meshStandardMaterial color="#0e1836" metalness={0.85} roughness={0.25} />
          </RoundedBox>
          {[
            [-0.45, 1.07],
            [-0.27, 0.95],
            [-0.45, 0.81],
          ].map(([cx, cy], idx) => (
            <mesh key={idx} position={[cx, cy, -0.125]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.075, 0.075, 0.03, 18]} />
              <meshStandardMaterial color="#46dff0" metalness={0.9} roughness={0.12} emissive="#295ee4" emissiveIntensity={0.4} />
            </mesh>
          ))}

          <mesh position={[0.76, 0.42, 0]}>
            <boxGeometry args={[0.04, 0.34, 0.05]} />
            <meshStandardMaterial color="#ff9933" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[-0.76, 0.56, 0]}>
            <boxGeometry args={[0.04, 0.24, 0.05]} />
            <meshStandardMaterial color="#46dff0" metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      </Float>

      <group ref={ringOuterRef}>
        <mesh>
          <torusGeometry args={[2.05, 0.032, 12, 72]} />
          <meshPhysicalMaterial
            color="#46dff0"
            emissive="#295ee4"
            emissiveIntensity={0.65}
            metalness={0.85}
            roughness={0.15}
            clearcoat={1}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 3]}>
          <torusGeometry args={[2.16, 0.015, 10, 56, Math.PI * 1.1]} />
          <meshStandardMaterial color="#ff9933" emissive="#ff9933" emissiveIntensity={0.85} />
        </mesh>
      </group>

      <group ref={ringInnerRef}>
        <mesh>
          <torusGeometry args={[1.7, 0.025, 12, 64]} />
          <meshPhysicalMaterial
            color="#ff9933"
            emissive="#ff7a00"
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </group>

      <group ref={shieldSatRef}>
        <mesh>
          <octahedronGeometry args={[0.24, 0]} />
          <meshPhysicalMaterial
            color="#46dff0"
            emissive="#295ee4"
            emissiveIntensity={0.75}
            metalness={0.7}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.36, 0.018, 8, 24]} />
          <meshStandardMaterial color="#ffffff" emissive="#46dff0" emissiveIntensity={0.7} />
        </mesh>
      </group>

      <group ref={keySatRef}>
        <mesh position={[0, 0.12, 0]}>
          <torusGeometry args={[0.14, 0.04, 10, 20]} />
          <meshStandardMaterial color="#ff9933" emissive="#ff7a00" emissiveIntensity={0.65} metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.28, 10]} />
          <meshStandardMaterial color="#ff9933" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.07, -0.18, 0]}>
          <boxGeometry args={[0.12, 0.05, 0.04]} />
          <meshStandardMaterial color="#ffffff" emissive="#ff9933" emissiveIntensity={0.6} />
        </mesh>
      </group>

      <ConstellationLattice count={isMobile ? 18 : 34} />
    </group>
  );
}

export function PhoneLocker3D({
  className = "",
  triggerSelector = ".appie-hero-6-area, .appie-hero-area, .appie-hero-area-2",
}) {
  const wrapRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const [visible, setVisible] = useState(true);
  const [webglOk, setWebglOk] = useState(false);
  const { reducedMotion, isTouchDevice } = useMotion3D();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setWebglOk(canUseWebGL());
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && !document.hidden),
      { threshold: 0.05 }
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
    if (reducedMotion || !visible) return undefined;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const triggerEl = document.querySelector(triggerSelector) || wrapRef.current;
        if (!triggerEl) return;
        const h = Math.max(1, triggerEl.offsetHeight);
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        scrollProgressRef.current = Math.min(1, Math.max(0, y / h));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion, visible, triggerSelector]);

  useEffect(() => {
    if (isTouchDevice || reducedMotion || !visible) return undefined;
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isTouchDevice, reducedMotion, visible]);

  if (!webglOk || reducedMotion) {
    return <Fallback3DSculpture variant="hero" className={className} />;
  }

  return (
    <div
      ref={wrapRef}
      className={`kvs-phone-3d-stage ${className}`}
      aria-hidden="true"
    >
      <WebGLErrorBoundary fallback={<Fallback3DSculpture variant="hero" className={className} />}>
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0.15, 5.7], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop={visible ? "always" : "demand"}
        >
          <ambientLight intensity={0.65} color="#c7dcff" />
          <directionalLight position={[4, 6, 5]} intensity={2.1} color="#ffffff" />
          <pointLight position={[-4, 2, 3]} intensity={1.8} color="#46dff0" distance={12} />
          <pointLight position={[4, -2.5, 2.5]} intensity={1.6} color="#ff9933" distance={12} />
          <spotLight position={[0, 5, -3]} intensity={1.5} angle={0.6} penumbra={1} color="#295ee4" />

          <Environment resolution={64} frames={1}>
            <Lightformer form="rect" intensity={2.4} color="#46dff0" position={[-4, 2, 3]} scale={[6, 2, 1]} />
            <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[3, 4, 4]} scale={[5, 2, 1]} />
            <Lightformer form="ring" intensity={1.6} color="#ff9933" position={[4, -3, 2]} scale={[4, 4, 1]} />
          </Environment>

          <PhoneSculptureRig
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            isMobile={isMobile}
          />

          <ContactShadows
            frames={1}
            position={[0, -2.15, 0]}
            opacity={0.4}
            scale={7}
            blur={2.2}
            far={4.2}
            color="#0e1133"
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

export default PhoneLocker3D;
