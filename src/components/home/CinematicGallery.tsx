"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";
import { ProductCardProps } from "@/components/ProductCard";
import { TextSplitter } from "@/components/TextSplitter";
import { LiquidImage } from "@/components/LiquidImage";

interface GalleryProps {
  heroImage: string;
  products: ProductCardProps[];
}

export function CinematicGallery({ heroImage, products }: GalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track vertical scroll progress over the entire 300vh container
  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Scroll Velocity Skew Effect (Awwwards staple)
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const skewVelocity = useTransform(smoothVelocity, [-1000, 0, 1000], [5, 0, -5]);

  // Hero Section Parallax and Fading
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.2]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], ["0%", "20%"]);

  // Global Background Color Transition (Black to White)
  const backgroundColor = useTransform(
    scrollYProgress,
    [0.2, 0.4],
    ["#050505", "#FFFFFF"]
  );

  // Text Color Transition to contrast with background
  const textColor = useTransform(
    scrollYProgress,
    [0.2, 0.4],
    ["#FFFFFF", "#111111"]
  );

  // Collection Section Reveal
  const collectionY = useTransform(scrollYProgress, [0.2, 0.4], ["50%", "0%"]);
  const collectionOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);

  return (
    <motion.div 
      ref={containerRef} 
      style={{ backgroundColor }} 
      className="relative w-full h-[300vh] transition-colors duration-0"
    >
      {/* --- HERO SECTION (PINNED) --- */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        
        {/* Massive Cinematic Background Video/Image */}
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-60"
          >
            <source src="https://player.vimeo.com/external/530366620.sd.mp4?s=d00e5f29d2b8ea4b21b4a3a6064af951a877d9c8&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]" />
        </motion.div>

        {/* Flawless Typographic Hero Text with Text Splitter */}
        <motion.div 
          style={{ opacity: heroOpacity }}
          className="relative z-10 flex flex-col items-center text-center mt-20 will-change-transform"
        >
          <h1 className="text-6xl md:text-8xl lg:text-[10vw] font-serif text-white tracking-tighter leading-none mb-6">
            <TextSplitter text="Luxe & Loot" />
          </h1>
          <p className="text-white/80 text-[10px] md:text-xs tracking-[0.6em] uppercase font-light">
            <TextSplitter text="Sensory Overload" />
          </p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: heroOpacity }}
          className="absolute bottom-12 flex flex-col items-center will-change-transform"
        >
          <div className="w-[1px] h-20 bg-gradient-to-b from-white/0 via-white/50 to-white/0 animate-pulse mb-6" />
          <p className="text-white text-[8px] tracking-[0.4em] uppercase font-bold">Scroll to Ascend</p>
        </motion.div>
      </div>

      {/* --- COLLECTION SHOWCASE (SCROLLS OVER HERO WITH SKEW PHYSICS) --- */}
      <motion.div 
        style={{ y: collectionY, opacity: collectionOpacity, color: textColor, skewY: skewVelocity }}
        className="relative z-20 w-full min-h-[150vh] flex flex-col items-center justify-center py-32 px-6 md:px-12 will-change-transform"
      >
        <div className="max-w-screen-2xl w-full flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          {/* Typographic Block */}
          <div className="flex-1 text-center md:text-left">
            <span className="text-[#D4AF37] text-[10px] uppercase tracking-[0.5em] font-sans block mb-6">
              Chapter 01
            </span>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-10 leading-[1.1]">
              <TextSplitter text="The Art of" />
              <br/>
              <TextSplitter text="Adornment" className="italic font-light text-[#D4AF37]" />
            </h2>
            <p className="opacity-70 text-sm font-sans font-light leading-relaxed max-w-md mx-auto md:mx-0 mb-12">
              Every piece is meticulously engineered. Waterproof, tarnish-free, and designed to transcend passing trends. This is legacy wear.
            </p>
            <Link 
              href="/shop" 
              className="inline-block border-b border-[#D4AF37] pb-2 uppercase text-[10px] tracking-[0.4em] font-bold hover:text-[#D4AF37] transition-colors"
            >
              Explore Collection
            </Link>
          </div>
          
          {/* Immaculate Product Grid with Liquid WebGL Hovers */}
          <div className="flex-1 w-full grid grid-cols-2 gap-4 md:gap-8">
            {products.slice(0, 2).map((product, idx) => (
              <div 
                key={product.id || idx} 
                className={`relative w-full aspect-[3/4] group overflow-hidden ${idx === 1 ? 'md:mt-32' : ''}`}
              >
                <LiquidImage 
                  src={product.image_urls?.[0] ?? heroImage} 
                  alt={product.title} 
                />
                
                {/* Floating Product Info */}
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-t from-black/60 to-transparent pointer-events-none">
                  <p className="text-white font-serif text-lg">{product.title}</p>
                  <p className="text-white/80 text-[10px] uppercase tracking-widest mt-1">PKR {product.price}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </motion.div>

      {/* Extreme Footer Marquee Directional Tracker */}
      <div className="relative z-20 w-full h-screen flex items-center justify-center overflow-hidden bg-black text-white mix-blend-difference pointer-events-none">
          <motion.div 
            style={{ x: useTransform(smoothVelocity, [-1000, 0, 1000], ["-20%", "0%", "20%"]) }}
            className="whitespace-nowrap text-[20vw] font-serif tracking-tighter uppercase leading-none opacity-20"
          >
            500 TRILLION — LUXE & LOOT — 500 TRILLION — LUXE & LOOT
          </motion.div>
      </div>

    </motion.div>
  );
}
