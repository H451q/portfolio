"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";

export default function Walker() {
  const { scrollYProgress } = useScroll();
  
  // Smooth out the scroll value for a fluid walking motion
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  // Map the scroll progress (0 to 1) to vertical position (in pixels)
  // We use a custom transform to keep it within the viewport
  const y = useTransform(smoothProgress, [0, 1], ["0vh", "90vh"]);

  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render on the server or if user prefers reduced motion
  if (!mounted || shouldReduceMotion) return null;

  return (
    <motion.div
      style={{ y }}
      className="fixed left-4 md:left-8 top-0 z-40 hidden md:flex flex-col items-center pointer-events-none"
    >
      {/* The Stick Figure SVG */}
      <svg
        width="24"
        height="40"
        viewBox="0 0 24 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[var(--highlight)]"
      >
        {/* Head */}
        <circle cx="12" cy="6" r="4" stroke="currentColor" strokeWidth="2" />
        {/* Body */}
        <line x1="12" y1="10" x2="12" y2="24" stroke="currentColor" strokeWidth="2" />
        {/* Left Leg */}
        <motion.line
          x1="12"
          y1="24"
          x2="6"
          y2="36"
          stroke="currentColor"
          strokeWidth="2"
          animate={{ rotate: [0, 15, 0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
          style={{ originX: "12px", originY: "24px" }}
        />
        {/* Right Leg */}
        <motion.line
          x1="12"
          y1="24"
          x2="18"
          y2="36"
          stroke="currentColor"
          strokeWidth="2"
          animate={{ rotate: [0, -15, 0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
          style={{ originX: "12px", originY: "24px" }}
        />
        {/* Left Arm */}
        <motion.line
          x1="12"
          y1="14"
          x2="5"
          y2="20"
          stroke="currentColor"
          strokeWidth="2"
          animate={{ rotate: [0, -15, 0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
          style={{ originX: "12px", originY: "14px" }}
        />
        {/* Right Arm */}
        <motion.line
          x1="12"
          y1="14"
          x2="19"
          y2="20"
          stroke="currentColor"
          strokeWidth="2"
          animate={{ rotate: [0, 15, 0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
          style={{ originX: "12px", originY: "14px" }}
        />
      </svg>
      
      {/* The dashed path line behind the walker */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 h-[200vh] border-l-2 border-dashed border-[var(--border)] -z-10" />
    </motion.div>
  );
}