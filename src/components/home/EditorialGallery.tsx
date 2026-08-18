"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ProductCardProps } from "@/components/ProductCard";

interface GalleryProps {
  products: ProductCardProps[];
}

// Subtle curtain reveal animation for images
const curtainVariant = {
  hidden: { scaleY: 1 },
  visible: { 
    scaleY: 0, 
    transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
  }
};

const imageVariant = {
  hidden: { scale: 1.1 },
  visible: { 
    scale: 1, 
    transition: { duration: 1.5, ease: [0.76, 0, 0.24, 1] } 
  }
};

export function EditorialGallery({ products }: GalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Extremely subtle vertical parallax for the hero
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="w-full bg-black text-white">
      
      {/* 1. THE VOGUE ASYMMETRIC EDITORIAL GRID */}
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 py-32 md:py-48 flex flex-col gap-32 md:gap-48">
        
        {/* Editorial Intro Text */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
            An exploration of raw elegance. Crafted to transcend time.
          </h2>
          <Link 
            href="/shop"
            className="inline-block border-b border-white/50 pb-1 text-xs uppercase tracking-[0.2em] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
          >
            Discover the Collection
          </Link>
        </motion.div>

        {/* Asymmetric Block 1: Massive Left, Stacked Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-center">
          
          {/* Massive Portrait Image (Left) */}
          <div className="md:col-span-7 relative aspect-[3/4] overflow-hidden bg-[#111111]">
            <motion.div 
              variants={curtainVariant} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-20%" }}
              className="absolute inset-0 bg-black z-10 origin-bottom"
            />
            <motion.div
              variants={imageVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20%" }}
              className="absolute inset-0"
            >
              <Image 
                src={products[0]?.image_urls?.[0] || "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800"} 
                alt={products[0]?.title || "Jewelry"}
                fill
                className="object-cover"
              />
            </motion.div>
            {/* Caption */}
            <div className="absolute bottom-6 left-6 z-20 mix-blend-difference text-white">
              <p className="font-serif text-2xl">{products[0]?.title}</p>
              <p className="text-[10px] uppercase tracking-widest mt-1">PKR {products[0]?.price}</p>
            </div>
          </div>

          {/* Stacked Details (Right) */}
          <div className="md:col-span-5 flex flex-col gap-6 md:gap-12 mt-12 md:mt-0">
            {/* Text Block */}
            <div className="pb-12 md:pb-24 border-b border-white/10">
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/50 block mb-4">Edition 01</span>
              <p className="text-lg md:text-xl font-serif font-light leading-relaxed">
                We believe that true luxury whispers. It is found in the weight of the metal, the precision of the cut, and the flawless execution of the invisible details.
              </p>
            </div>
            
            {/* Smaller Detail Image */}
            <div className="relative aspect-square overflow-hidden bg-[#111111] w-3/4 self-end">
              <motion.div 
                variants={curtainVariant} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true, margin: "-20%" }}
                className="absolute inset-0 bg-black z-10 origin-bottom"
              />
              <motion.div
                variants={imageVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-20%" }}
                className="absolute inset-0"
              >
                <Image 
                  src={products[1]?.image_urls?.[0] || "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800"} 
                  alt={products[1]?.title || "Jewelry"}
                  fill
                  className="object-cover"
                />
              </motion.div>
              <Link href={`/product/${products[1]?.id}`} className="absolute inset-0 z-20" />
            </div>
          </div>
        </div>

        {/* Asymmetric Block 2: Centered Editorial Landscape */}
        <div className="w-full flex flex-col items-center">
          <div className="w-full md:w-[80%] relative aspect-video md:aspect-[21/9] overflow-hidden bg-[#111111]">
            <motion.div 
              variants={curtainVariant} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-20%" }}
              className="absolute inset-0 bg-black z-10 origin-top"
            />
            <motion.div
              variants={imageVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20%" }}
              className="absolute inset-0"
            >
              <Image 
                src={products[2]?.image_urls?.[0] || "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800"} 
                alt={products[2]?.title || "Jewelry"}
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
          <div className="mt-8 flex justify-between items-center w-full md:w-[80%] border-b border-white/10 pb-6">
            <p className="font-serif text-2xl">{products[2]?.title}</p>
            <Link 
              href={`/product/${products[2]?.id}`}
              className="text-[10px] uppercase tracking-widest hover:text-[#D4AF37] transition-colors"
            >
              View Detail
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
