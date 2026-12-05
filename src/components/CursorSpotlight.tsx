import { useMotionValue, useSpring } from "framer-motion";
import { motion } from "framer-motion";

export function CursorSpotlight() {
  const mouse = useMotionValue(0);
  const spring = useSpring(mouse, { stiffness: 320, damping: 28, mass: 0.2 });
  return (
    <motion.div
      className="spotlight"
      style={{ x: spring, y: spring, opacity: 0.9 }}
    />
  );
}
