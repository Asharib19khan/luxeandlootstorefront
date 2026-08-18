"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";
import { ProductCardProps } from "@/components/ProductCard";
import { Sparkles } from "lucide-react";

interface GalleryProps {
  heroImage: string;
  products: ProductCardProps[];
}

const CINEMATIC_VIDEO = "https://player.vimeo.com/external/530366620.sd.mp4?s=d00e5f29d2b8ea4b21b4a3a6064af951a877d9c8&profile_id=165&oauth2_token_id=57447761"; // High fashion model/jewelry abstract video
const HERO_POSTER = "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2000&auto=format&fit=crop";

export function HorizontalGallery({ heroImage, products }: GalleryProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  
  // The magic of horizontal scrolling: Map vertical scroll progress into a horizontal translation.
  const { scrollYProgress, scrollY } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  // Fluid Motion Physics: Skew images based on scroll velocity
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocitySkew = useTransform(smoothVelocity, [-1000, 0, 1000], [5, 0, -5]);

  return (
    <>
      {/* DESKTOP HORIZONTAL GALLERY */}
      <div ref={targetRef} className="relative h-[400vh] bg-white hidden md:block">
        {/* Sticky container that holds the horizontal track */}
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          
          {/* The massive horizontal track (400vw wide for 4 rooms) */}
          <motion.div style={{ x }} className="flex h-full w-[400vw]">
            
            {/* ROOM 1: THE GRAND ENTRANCE (HERO) */}
            <div className="relative h-full w-screen flex flex-col items-center justify-center bg-white shrink-0 overflow-hidden pt-20 px-12">
              
              {/* Massive Pink Gradient Typography */}
              <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                <h1 className="text-[15vw] font-serif font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#ec4899] via-[#f472b6] to-[#fbcfe8] leading-[0.8] tracking-tighter text-center whitespace-nowrap opacity-20">
                  LUXE &amp; LOOT
                </h1>
              </div>

              {/* Cinematic Floating Video with Velocity Skew */}
              <motion.div 
                style={{ skewX: velocitySkew }}
                className="relative z-10 w-[400px] h-[400px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px] origin-bottom overflow-hidden rounded-[40px] shadow-[0_0_100px_rgba(236,72,153,0.15)]"
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={HERO_POSTER}
                  className="absolute inset-0 w-full h-full object-cover scale-105"
                >
                  <source src={CINEMATIC_VIDEO} type="video/mp4" />
                </video>
              </motion.div>

              <div className="absolute bottom-16 flex flex-col items-center z-20">
                <p className="text-[#111111] text-[10px] tracking-[0.4em] uppercase font-light mb-8 font-sans bg-white/50 px-4 py-2 backdrop-blur-md rounded-full">
                  The Pinnacle of Haute Joaillerie
                </p>
                <div className="w-[1px] h-16 bg-[#ec4899]" />
                <p className="text-[#ec4899] text-[8px] tracking-widest uppercase mt-4 font-sans">Scroll to explore</p>
              </div>
            </div>

            {/* ROOM 2: ASYMMETRICAL EDITORIAL SPREAD */}
            <div className="relative h-full w-screen flex items-center justify-center bg-[#FAFAFA] shrink-0 border-l border-[#fbcfe8]/30 overflow-hidden">
              <div className="w-full max-w-screen-2xl px-12 grid grid-cols-12 gap-8 h-[80vh] items-center relative">
                
                {/* Huge Background Typography Masking */}
                <h2 className="absolute -left-20 top-20 text-[20vw] font-serif text-[#fbcfe8] opacity-30 italic whitespace-nowrap pointer-events-none select-none mix-blend-multiply">
                  Adornment
                </h2>

                <div className="col-span-4 z-10 relative">
                  <p className="text-[#ec4899] text-[9px] uppercase tracking-[0.5em] font-sans mb-8">
                    Chapter 01
                  </p>
                  <h3 className="text-6xl lg:text-8xl font-serif text-[#111111] mb-8 leading-[0.9]">
                    The<br/>Art<br/><span className="italic">of Form</span>
                  </h3>
                  <p className="text-[#666666] text-xs font-sans font-light leading-relaxed max-w-[250px] mb-12">
                    Each piece is meticulously crafted, elevating everyday wear into a statement of timeless elegance.
                  </p>
                  <Link href="/shop" className="text-[#111111] border-b border-[#ec4899] pb-1 uppercase text-[9px] tracking-[0.4em] font-sans hover:text-[#ec4899] transition-colors">
                    Explore Collection
                  </Link>
                </div>
                
                <div className="col-span-8 flex items-end justify-center gap-12 relative h-full pb-20">
                  {/* Extreme Asymmetry: Image 1 */}
                  <motion.div style={{ skewX: velocitySkew }} className="w-[30%] aspect-[3/4] relative z-20 mt-auto bg-white shadow-2xl p-4">
                    <div className="relative w-full h-full overflow-hidden">
                      <Image 
                        src={products[0]?.image_urls?.[0] ?? heroImage}
                        alt="Jewelry"
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-[1.5s]"
                      />
                    </div>
                  </motion.div>

                  {/* Extreme Asymmetry: Image 2 */}
                  <motion.div style={{ skewX: velocitySkew }} className="w-[50%] aspect-[4/5] relative z-10 mb-32 bg-white shadow-xl p-2 -ml-16 border border-[#fbcfe8]/50">
                    <div className="relative w-full h-full overflow-hidden">
                      <Image 
                        src={products[1]?.image_urls?.[0] ?? heroImage}
                        alt="Jewelry"
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-[1.5s]"
                      />
                    </div>
                  </motion.div>
                </div>

              </div>
            </div>

            {/* ROOM 3: THE DARK LUXURY STUDIO */}
            <div className="relative h-full w-screen flex items-center justify-center bg-[#050505] shrink-0 overflow-hidden">
               <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#ec4899]/10 rounded-full blur-[120px] pointer-events-none" />
               <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />
               
               <div className="w-full max-w-screen-2xl px-12 flex flex-col items-center text-center z-10">
                  <span className="text-[#fbcfe8] text-[10px] tracking-[0.4em] uppercase font-light mb-8 drop-shadow-[0_0_10px_rgba(251,207,232,0.5)]">
                    Bespoke Creation
                  </span>
                  <h2 className="text-6xl md:text-8xl font-serif text-white mb-12 drop-shadow-2xl">
                    The Charm Studio
                  </h2>
                  
                  <div className="flex gap-6 mb-16">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-black hover:scale-110 text-white transition-all duration-500 cursor-pointer shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                        <Sparkles size={20} strokeWidth={1} />
                      </div>
                    ))}
                  </div>

                  <Link href="/studio" className="bg-white text-black hover:bg-[#ec4899] hover:text-white transition-colors duration-500 px-16 py-6 uppercase tracking-[0.3em] text-[10px] font-bold shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                    Enter The Workshop
                  </Link>
               </div>
            </div>

            {/* ROOM 4: THE HERITAGE */}
            <div className="relative h-full w-screen flex items-center justify-center bg-[#FAFAFA] shrink-0 border-l border-[#fbcfe8]/30">
              <div className="flex flex-col items-center text-center max-w-3xl px-6">
                <h1 className="text-[8vw] font-serif text-[#ec4899] opacity-10 mb-8 italic">Heritage</h1>
                <p className="text-[#111111] text-lg md:text-2xl font-serif leading-relaxed mb-16">
                  "We do not just create jewelry. We engineer legacy. Designed in Pakistan, crafted for the world."
                </p>
                <div className="w-24 h-[1px] bg-[#ec4899] mb-16" />
                <Link href="/about" className="text-[#666666] hover:text-[#ec4899] transition-colors uppercase text-[10px] tracking-[0.4em]">
                  Discover Our Story
                </Link>
              </div>
            </div>

          </motion.div>
        </div>
      </div>

      {/* MOBILE SNAP GALLERY (FULL-SCREEN TIKTOK STYLE) */}
      <div className="md:hidden w-full h-screen h-[100dvh] overflow-y-scroll snap-y snap-mandatory bg-white hide-scrollbar">
        
        {/* Mobile Snap Room 1: Cinematic Full-Screen Hero */}
        <div className="relative w-full h-screen h-[100dvh] snap-start snap-always flex flex-col items-center justify-center overflow-hidden bg-black">
          {/* Full Screen Auto-playing Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={HERO_POSTER}
            className="absolute inset-0 w-full h-full object-cover opacity-70 scale-105"
          >
            <source src={CINEMATIC_VIDEO} type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80 z-10" />

          <div className="relative z-20 flex flex-col items-center text-center px-6 mt-32">
            <h1 className="text-5xl font-serif font-bold text-white leading-tight mb-4 drop-shadow-xl">
              Luxe &amp; Loot
            </h1>
            <p className="text-white/90 text-[10px] tracking-[0.4em] uppercase font-light drop-shadow-md">
              The Pinnacle of Haute Joaillerie
            </p>
          </div>

          <div className="absolute bottom-16 flex flex-col items-center z-20">
            <div className="w-[1px] h-16 bg-white/50 mb-4" />
            <p className="text-white text-[8px] tracking-widest uppercase font-bold animate-pulse">Swipe Down</p>
          </div>
        </div>

        {/* Mobile Snap Room 2: Collections */}
        <div className="relative w-full h-screen h-[100dvh] snap-start snap-always bg-[#FAFAFA] flex flex-col items-center justify-center px-6">
          <p className="text-[#ec4899] text-[9px] uppercase tracking-[0.4em] font-sans mb-4">Chapter 01</p>
          <h2 className="text-4xl font-serif text-[#111111] mb-6 text-center leading-[1.1]">The Art of<br/><span className="italic text-[#ec4899]">Adornment</span></h2>
          
          <div className="relative w-full max-w-sm aspect-[4/5] bg-white shadow-2xl p-2 mb-10 border border-[#fbcfe8]/30">
            <div className="relative w-full h-full overflow-hidden">
              <Image 
                src={products[0]?.image_urls?.[0] ?? heroImage}
                alt="Jewelry Collection"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <Link href="/shop" className="text-[#111111] border-b border-[#ec4899] pb-1 uppercase text-[10px] tracking-[0.3em] font-bold">
            Explore Collection
          </Link>
        </div>

        {/* Mobile Snap Room 3: Dark Luxury Studio */}
        <div className="relative w-full h-screen h-[100dvh] snap-start snap-always bg-[#050505] flex flex-col items-center justify-center px-6 overflow-hidden">
          <div className="absolute top-1/4 left-0 w-[300px] h-[300px] bg-[#ec4899]/10 rounded-full blur-[100px] pointer-events-none" />
          
          <span className="text-[#fbcfe8] text-[9px] tracking-[0.4em] uppercase font-light mb-6 drop-shadow-md z-10">Bespoke Creation</span>
          <h2 className="text-5xl font-serif text-white mb-10 text-center z-10 drop-shadow-lg">The Charm<br/>Studio</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12 max-w-[250px] z-10">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-16 h-16 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center text-white">
                <Sparkles size={18} strokeWidth={1.5} />
              </div>
            ))}
          </div>
          
          <Link href="/studio" className="bg-white text-black px-10 py-5 uppercase tracking-[0.2em] text-[10px] font-bold shadow-[0_0_30px_rgba(255,255,255,0.1)] z-10">
            Enter Workshop
          </Link>
        </div>

        {/* Mobile Snap Room 4: Heritage */}
        <div className="relative w-full h-screen h-[100dvh] snap-start snap-always bg-[#FAFAFA] flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-[20vw] font-serif text-[#ec4899] opacity-10 absolute top-32 italic">Heritage</h1>
          <p className="text-[#111111] text-xl font-serif leading-relaxed mb-10 mt-32 z-10">
            "We do not just create jewelry. We engineer legacy."
          </p>
          <div className="w-16 h-[1px] bg-[#ec4899] mx-auto mb-10 z-10" />
          <Link href="/about" className="text-[#666666] uppercase text-[9px] tracking-[0.3em] z-10 border-b border-transparent hover:border-[#666666] pb-1 transition-all">
            Discover Our Story
          </Link>
        </div>
      </div>
    </>
  );
}
