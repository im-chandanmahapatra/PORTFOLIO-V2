import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * SignatureScene — the hero's 3D signature.
 *
 * The signature bitmap is sampled into a cloud of ink particles that sit at
 * different depths. Scroll-free "writing" reveals them left → right, each
 * particle flying in from depth into the plane. A warm pen-tip glow travels
 * along the stroke. The whole plane tilts gently toward the cursor.
 *
 * Client-only: loaded lazily by SignatureStage (desktop + WebGL + motion ok).
 */

const WORLD_WIDTH = 4.2;
const MAX_POINTS = 7000;
const WRITE_DELAY = 0.9; // seconds, lets the hero copy land first
const WRITE_DURATION = 3.4; // seconds to finish the stroke

// sRGB hex → shader-space vec3 (no colour-space conversion: the shader writes
// straight to the sRGB framebuffer).
function hexToVec3(hex: string): THREE.Vector3 {
  const n = parseInt(hex.replace("#", ""), 16);
  return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
}

type Sampled = {
  pos: Float32Array;
  aX: Float32Array;
  aSeed: Float32Array;
};

/** Turn the signature's alpha mask into a seeded, evenly thinned particle set. */
async function sampleSignature(src: string): Promise<Sampled> {
  const img = new Image();
  img.src = src;
  await img.decode();

  const W = 560;
  const H = Math.round((W * img.naturalHeight) / img.naturalWidth);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("no 2d context");
  ctx.drawImage(img, 0, 0, W, H);
  const { data } = ctx.getImageData(0, 0, W, H);

  const ink: number[] = [];
  for (let i = 0; i < W * H; i++) {
    if (data[i * 4 + 3] > 90) ink.push(i);
  }

  // Seeded PRNG so the cloud is identical on every visit.
  let seed = 1337;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Fisher–Yates shuffle, then keep MAX_POINTS of them: even density, no clumps.
  for (let i = ink.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [ink[i], ink[j]] = [ink[j], ink[i]];
  }
  const n = Math.min(MAX_POINTS, ink.length);

  const pos = new Float32Array(n * 3);
  const aX = new Float32Array(n);
  const aSeed = new Float32Array(n);
  for (let k = 0; k < n; k++) {
    const idx = ink[k];
    const x = idx % W;
    const y = Math.floor(idx / W);
    const u = x / (W - 1);
    const v = y / (H - 1);
    pos[k * 3] = (u - 0.5) * WORLD_WIDTH;
    pos[k * 3 + 1] = -(v - 0.5) * WORLD_WIDTH * (H / W);
    pos[k * 3 + 2] = 0;
    aX[k] = u;
    aSeed[k] = rnd();
  }
  return { pos, aX, aSeed };
}

const vertexShader = /* glsl */ `
  attribute float aX;
  attribute float aSeed;
  uniform float uProgress;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  varying float vAlpha;
  varying float vTip;

  void main() {
    // 0 → 1 as the writing front passes this particle.
    float k = clamp((uProgress - aX) * 16.0, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);

    vec3 p = position;
    // Particles fly in from depth and settle onto the plane.
    p.z += (1.0 - k) * (aSeed - 0.5) * 2.6;
    // Faint breathing once written.
    p.z += sin(uTime * 0.7 + aSeed * 6.2831) * 0.05 * k;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float shimmer = 1.0 + 0.22 * sin(uTime * 1.3 + aSeed * 12.0);
    gl_PointSize = uSize * uPixelRatio * k * shimmer * (7.0 / -mv.z);

    vAlpha = k * (0.55 + 0.45 * aSeed);
    // Warm glow exactly at the pen tip, fading once the stroke is complete.
    vTip = exp(-pow((uProgress - aX) * 26.0, 2.0)) * step(uProgress, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uAccent;
  varying float vAlpha;
  varying float vTip;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.05, d) * vAlpha;
    vec3 c = mix(uColor, uAccent, clamp(vTip, 0.0, 1.0));
    gl_FragColor = vec4(c, a);
  }
`;

function Writer({ data }: { data: Sampled }) {
  const group = useRef<THREE.Group>(null);
  const startAt = useRef<number | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { gl } = useThree();

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(data.pos, 3));
    g.setAttribute("aX", new THREE.BufferAttribute(data.aX, 1));
    g.setAttribute("aSeed", new THREE.BufferAttribute(data.aSeed, 1));
    return g;
  }, [data]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uPixelRatio: { value: 1 },
          uSize: { value: 2.4 },
          uColor: { value: hexToVec3("#F6F1E7") },
          uAccent: { value: hexToVec3("#FF6A45") },
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  const points = useMemo(() => new THREE.Points(geometry, material), [geometry, material]);

  useEffect(() => {
    material.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 2);
  }, [gl, material]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state) => {
    const now = state.clock.elapsedTime;
    if (startAt.current === null) startAt.current = now;
    const t = (now - startAt.current - WRITE_DELAY) / WRITE_DURATION;
    material.uniforms.uProgress.value = Math.max(0, Math.min(1.2, t));
    material.uniforms.uTime.value = now;

    const g = group.current;
    if (g) {
      // Depth: ease toward the cursor, with a resting tilt for perspective.
      const tx = -0.12 + pointer.current.y * -0.1;
      const ty = pointer.current.x * 0.16;
      g.rotation.x += (tx - g.rotation.x) * 0.05;
      g.rotation.y += (ty - g.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={group}>
      <primitive object={points} />
    </group>
  );
}

export default function SignatureScene({ src, visible }: { src: string; visible: boolean }) {
  const [data, setData] = useState<Sampled | null>(null);

  useEffect(() => {
    let alive = true;
    sampleSignature(src)
      .then((d) => {
        if (alive) setData(d);
      })
      .catch(() => {
        /* Sampling failed: the static watermark in the hero stays visible. */
      });
    return () => {
      alive = false;
    };
  }, [src]);

  if (!data) return null;

  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0, 6], fov: 35, near: 0.1, far: 50 }}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <Writer data={data} />
    </Canvas>
  );
}
