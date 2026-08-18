"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export function CharmStudioSection({ imageFallback }: { imageFallback: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  
  return (
    <section ref={containerRef} className="w-full bg-[#E8D3C3] py-32 px-6 lg:px-12 overflow-hidden relative">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10">
        <div className="lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
          <span className="text-[10px] uppercase tracking-[0.4em] font-light mb-6 block text-[#111111]">
            The Atelier
          </span>
          
          <h2 className="font-serif text-5xl lg:text-7xl font-normal text-[#111111] mb-8 leading-[1.1]">
            Bespoke <br/><span className="italic font-light">Creations</span>
          </h2>
          
          <p className="text-[#333333] text-xs leading-relaxed mb-12 font-light max-w-md mx-auto lg:mx-0 tracking-wide">
            Personalize your narrative. Select your fine chain, curate your symbolic charms, and determine your exquisite length.
          </p>

          <div className="flex justify-center lg:justify-start">
            <Link 
              href="/studio" 
              className="inline-flex items-center justify-center gap-4 bg-[#111111] hover:bg-white text-white hover:text-[#111111] px-12 py-5 tracking-[0.3em] text-[10px] uppercase font-light transition-colors duration-500"
            >
              Enter Studio
            </Link>
          </div>
        </div>

        <div className="lg:w-1/2 w-full relative">
          <div className="aspect-[4/5] bg-white overflow-hidden relative group">
             <motion.div style={{ y: imageY }} className="absolute inset-0 scale-125">
               <Image 
                 src={imageFallback}
                 alt="Charm Studio Customization"
                 fill
                 className="object-cover"
               />
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
