"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export function HeritageSection({ image1, image2 }: { image1: string, image2: string }) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Graff-inspired letter spacing expansion on scroll
  const letterSpacing = useTransform(scrollYProgress, [0.3, 0.6], ["0.1em", "0.4em"]);
  const opacityFade = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  
  // Parallax for the dual asymmetrical images
  const image1Y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const image2Y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  
  // Extreme slow zoom for luxury feel
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={containerRef} className="w-full bg-[#111111] text-white py-40 overflow-hidden relative">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        
        {/* Graff Typography Reveal */}
        <motion.div style={{ opacity: opacityFade }} className="text-center mb-32">
          <span className="text-[10px] uppercase tracking-[0.4em] font-light text-[#888888] block mb-6">
            Our Heritage
          </span>
          <motion.h2 
            style={{ letterSpacing }} 
            className="font-serif text-5xl md:text-7xl lg:text-[6rem] font-normal uppercase leading-tight"
          >
            The Artisan
          </motion.h2>
        </motion.div>

        {/* Asymmetrical Parallax Grid */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-8 justify-between relative">
          
          <div className="w-full lg:w-[45%] lg:mt-32">
            <div className="aspect-[3/4] relative overflow-hidden bg-[#222222]">
              <motion.div style={{ y: image1Y, scale: imageScale }} className="absolute inset-0 scale-125">
                <Image 
                  src={image1}
                  alt="Heritage Detail 1"
                  fill
                  className="object-cover opacity-80"
                />
              </motion.div>
            </div>
          </div>

          <div className="w-full lg:w-[40%] flex flex-col items-start z-10">
            <p className="text-[#CCCCCC] text-xs leading-[2.5] tracking-widest font-light mb-16 lg:-ml-12 bg-[#111111]/80 backdrop-blur-md p-8 border border-white/10 relative">
              Every creation is born from an uncompromising pursuit of perfection. Sourced from the finest materials globally, and hand-finished by master artisans, Luxe & Loot bridges the gap between ancient metallurgical traditions and contemporary avant-garde aesthetics. We do not just make jewelry; we engineer legacy.
            </p>
            
            <div className="aspect-[4/5] w-full relative overflow-hidden bg-[#222222]">
              <motion.div style={{ y: image2Y, scale: imageScale }} className="absolute inset-0 scale-125">
                <Image 
                  src={image2}
                  alt="Heritage Detail 2"
                  fill
                  className="object-cover opacity-80"
                />
              </motion.div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
