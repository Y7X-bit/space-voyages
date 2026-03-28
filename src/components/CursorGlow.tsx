import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CursorGlow = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useMotionValue(-100);
  const trailY = useMotionValue(-100);
  const [isHovering, setIsHovering] = useState(false);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const springTrail = { damping: 40, stiffness: 120, mass: 0.8 };

  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);
  const trailSX = useSpring(trailX, springTrail);
  const trailSY = useSpring(trailY, springTrail);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      trailX.set(e.clientX);
      trailY.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      setIsHovering(
        !!(el.closest("button") || el.closest("a") || el.closest("[role='button']"))
      );
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      {/* Outer glow blob */}
      <motion.div
        className="pointer-events-none fixed z-[200] rounded-full mix-blend-screen"
        style={{
          x: trailSX,
          y: trailSY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovering ? 160 : 80,
          height: isHovering ? 160 : 80,
          background: isHovering
            ? "radial-gradient(circle, rgba(180,200,255,0.18) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(180,200,255,0.10) 0%, transparent 70%)",
          transition: "width 0.3s ease, height 0.3s ease, background 0.3s ease",
        }}
      />
      {/* Sharp inner dot */}
      <motion.div
        className="pointer-events-none fixed z-[201] rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovering ? 6 : 8,
          height: isHovering ? 6 : 8,
          background: "rgba(255,255,255,0.9)",
          boxShadow: "0 0 8px rgba(255,255,255,0.6)",
          transition: "width 0.2s ease, height 0.2s ease",
        }}
      />
    </>
  );
};

export default CursorGlow;
