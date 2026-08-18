"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export type CategoryData = {
  name: string;
  image: string;
};

export function CategoriesSection({ categories }: { categories: CategoryData[] }) {
  const targetRef = useRef<HTMLDivElement>(null);
  
  // We want the section to be sticky while the user scrolls 200vh vertically
  // This hook will map that 200vh scroll progress (0 to 1) into a horizontal translation.
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Calculate translation distance based on number of items. 
  // -60% usually works for a typical array to scroll it horizontally.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-white">
      {/* Sticky container holds the horizontal scroll window */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        <div className="absolute top-32 left-12 md:left-24 lg:left-32 z-10 hidden md:block">
          <span className="text-[10px] font-light uppercase tracking-[0.4em] text-[#666666] block mb-4">
            Curated Lines
          </span>
          <h2 className="font-serif text-5xl lg:text-7xl font-normal text-[#111111]">Signature<br/>Collections</h2>
        </div>

        <motion.div style={{ x }} className="flex gap-12 md:gap-24 pl-12 md:pl-[40vw] px-12">
          {categories.map((cat, i) => (
            <Link href="/shop" key={i} className="group flex flex-col items-center min-w-[160px] md:min-w-[280px]">
              <div className="w-40 h-40 md:w-[280px] md:h-[350px] overflow-hidden mb-8 relative">
                <div className="w-full h-full absolute inset-0 bg-[#FAFAFA]" />
                <Image 
                  src={cat.image} 
                  alt={cat.name} 
                  fill 
                  className="object-cover transition-transform duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105" 
                />
              </div>
              <span className="text-[10px] font-light uppercase tracking-[0.3em] text-[#111111] group-hover:text-[#E8D3C3] transition-colors text-center border-b border-transparent group-hover:border-[#E8D3C3] pb-2">
                {cat.name}
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
