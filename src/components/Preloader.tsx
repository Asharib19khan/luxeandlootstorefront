"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Elegant counter that slows down at the end
    const duration = 2500; // 2.5 seconds total loading
    const interval = 20; 
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      // Easing function to slow down the counter towards the end
      const progress = currentStep / steps;
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const newCount = Math.floor(easeOutExpo * 100);
      
      setCount(newCount);

      if (currentStep >= steps) {
        clearInterval(timer);
        setCount(100);
        setTimeout(() => setIsLoading(false), 400); // Small pause at 100 before animating out
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }} // Luxurious editorial slide up
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
        >
          <div className="flex flex-col items-center">
            {/* The elegant counting number */}
            <motion.div 
              className="text-[#111111] font-serif text-[12vw] sm:text-[8vw] leading-none tracking-tighter"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {count.toString().padStart(3, '0')}
            </motion.div>
            
            <motion.div 
              className="w-full h-[1px] bg-[#fbcfe8] mt-8 origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: count / 100 }}
              transition={{ duration: 0.1 }}
            />
            
            <motion.p 
              className="mt-6 text-[9px] uppercase tracking-[0.4em] font-light text-[#111111]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              The Maison Is Preparing
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
