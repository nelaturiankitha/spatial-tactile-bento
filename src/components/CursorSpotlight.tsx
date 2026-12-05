import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CursorSpotlight() {
  const pointerX = useMotionValue(-1000);
  const pointerY = useMotionValue(-1000);
  const prefersReducedMotion = useReducedMotion();
  const x = useSpring(pointerX, { stiffness: 320, damping: 28, mass: 0.2 });
  const y = useSpring(pointerY, { stiffness: 320, damping: 28, mass: 0.2 });

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch") {
        pointerX.set(event.clientX);
        pointerY.set(event.clientY);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [pointerX, pointerY]);

  return (
    <motion.div
      className="spotlight"
      aria-hidden="true"
      style={{ x: prefersReducedMotion ? pointerX : x, y: prefersReducedMotion ? pointerY : y, opacity: 0.9 }}
    />
  );
}
