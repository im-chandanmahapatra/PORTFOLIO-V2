import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { signatureImg } from "./media";

// Three.js only loads when the stage actually mounts (desktop, WebGL, motion ok).
const SignatureScene = lazy(() => import("./SignatureScene"));

function canUseWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Gate for the 3D signature. Renders nothing unless the 3D version can run
 * well: desktop width, WebGL available, and no reduced-motion preference.
 * In every other case the hero keeps its existing static watermark.
 */
export function SignatureStage({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    setEnabled(desktop && !reduced && canUseWebGL());
  }, [reduced]);

  // Pause the render loop while the stage is off-screen.
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ref} aria-hidden className={className}>
      <Suspense fallback={null}>
        <SignatureScene src={signatureImg} visible={visible} />
      </Suspense>
    </div>
  );
}
