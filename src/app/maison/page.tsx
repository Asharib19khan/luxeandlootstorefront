"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function MaisonPage() {
  return (
    <div className="w-full bg-[#FAFAFA] text-[#1A1A1A]">
      <section className="relative w-full h-[60vh] min-h-[500px] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=2000&auto=format&fit=crop" 
            alt="Atelier" 
            fill
            className="object-cover mix-blend-multiply opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFA] to-[#FAFAFA]/20 opacity-90" />
        </div>
        
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-playfair text-5xl md:text-7xl mb-4"
          >
            LA MAISON
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xs uppercase tracking-[0.3em] text-[#1A1A1A]/60 font-bold"
          >
            Our Heritage & Craft
          </motion.p>
        </div>
      </section>

      <section className="max-w-screen-md mx-auto px-6 py-24 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-lg md:text-xl font-light leading-loose text-[#1A1A1A]/80 mb-16"
        >
          Founded on the principle that everyday magic should be eternal, Luxe & Loot creates 
          tarnish-free, waterproof jewelry designed to be lived in. From our signature permanent 
          bracelets to our meticulously cast rings, every piece is a testament to enduring elegance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="aspect-video relative w-full mb-16 border border-[#1A1A1A]/5 shadow-sm"
        >
          <Image 
            src="https://images.unsplash.com/photo-1574686411546-24ba0da26425?q=80&w=1200&auto=format&fit=crop"
            alt="Craftsmanship"
            fill
            className="object-cover mix-blend-multiply"
          />
        </motion.div>

        <h2 className="font-playfair text-3xl text-[#A89060] mb-6">The Art of Permanence</h2>
        <p className="text-sm font-light leading-relaxed text-[#1A1A1A]/70 mb-12">
          We pioneered the Permanent Jewelry experience in Pakistan. Using micro-welding technology, 
          we seamlessly fuse solid gold and sterling silver chains directly onto your wrist, creating 
          a clasp-less symbol of infinite bonds. No turning back, just forever forward.
        </p>

        <Link 
          href="/studio"
          className="inline-block bg-[#1A1A1A] text-white px-10 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#A89060] transition-colors shadow-lg shadow-black/10"
        >
          Book a Studio Session
        </Link>
      </section>
    </div>
  );
}
