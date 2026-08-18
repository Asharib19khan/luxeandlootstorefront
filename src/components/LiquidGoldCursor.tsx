"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function LiquidGoldCursor() {
  const [isHovered, setIsHovered] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for a "liquid" trailing feel
  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  // Trailing dot springs
  const trailX = useSpring(cursorX, { damping: 30, stiffness: 100, mass: 1 });
  const trailY = useSpring(cursorY, { damping: 30, stiffness: 100, mass: 1 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <svg style={{ position: "absolute", width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <filter id="liquid-gold">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="liquid"
            />
            <feBlend in="SourceGraphic" in2="liquid" />
          </filter>
        </defs>
      </svg>

      <div 
        className="fixed inset-0 pointer-events-none z-[9999]" 
        style={{ filter: "url(#liquid-gold)" }}
      >
        {/* Main Cursor */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
            backgroundColor: "#F7E7CE",
            width: isHovered ? 60 : 20,
            height: isHovered ? 60 : 20,
            mixBlendMode: "difference",
          }}
          animate={{
            scale: isHovered ? 1.5 : 1,
            opacity: isHovered ? 0.8 : 1,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Liquid Trail */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            x: trailX,
            y: trailY,
            translateX: "-50%",
            translateY: "-50%",
            backgroundColor: "#F7E7CE",
            width: isHovered ? 40 : 12,
            height: isHovered ? 40 : 12,
            mixBlendMode: "difference",
          }}
        />
      </div>
    </>
  );
}
