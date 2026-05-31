"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 25, stiffness: 300 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 300 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
      style={{ x: springX, y: springY }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="#F5A623" strokeWidth="1.5" />
        <circle cx="10" cy="10" r="2" fill="#F5A623" />
        <line x1="10" y1="0"  x2="10" y2="5"  stroke="#F5A623" strokeWidth="1.5" />
        <line x1="10" y1="15" x2="10" y2="20" stroke="#F5A623" strokeWidth="1.5" />
        <line x1="0"  y1="10" x2="5"  y2="10" stroke="#F5A623" strokeWidth="1.5" />
        <line x1="15" y1="10" x2="20" y2="10" stroke="#F5A623" strokeWidth="1.5" />
      </svg>
    </motion.div>
  );
}
