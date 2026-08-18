"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function HeroSection({ heroImage }: { heroImage: string }) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full h-screen min-h-[800px] flex items-center justify-center bg-[#FAFAFA] overflow-hidden">
      <motion.div 
        style={{ opacity }} 
        className="absolute inset-0 z-0"
      >
        <video 
          src="/mobile_view_hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full opacity-80 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFA] via-transparent to-[#FAFAFA]/10 opacity-90 pointer-events-none" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-4 mix-blend-difference text-white"
      >
        <h1 className="font-sans font-black uppercase text-5xl md:text-7xl lg:text-8xl tracking-[0.25em] mb-6">
          DE LUXE
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-black/50 z-20 pointer-events-none"
      >
        <span className="text-[9px] uppercase tracking-[0.5em] font-bold">Scroll to Discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#A89060] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
