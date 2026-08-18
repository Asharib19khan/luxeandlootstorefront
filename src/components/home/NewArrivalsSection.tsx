"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { ProductCard, ProductCardProps } from "@/components/ProductCard";

export function NewArrivalsSection({ products }: { products: ProductCardProps[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] 
      } 
    },
  };

  return (
    <section className="w-full py-32 px-6 lg:px-12 bg-[#FAFAFA]" ref={ref}>
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex justify-between items-end mb-16 border-b border-[#E5E5E5] pb-6">
          <div>
            <p className="text-[#666666] text-[10px] uppercase tracking-[0.4em] mb-3 font-light">The Vault</p>
            <h2 className="font-serif text-5xl font-normal text-[#111111]">Exceptional Pieces</h2>
          </div>
          <Link 
            href="/shop" 
            className="text-[10px] uppercase tracking-[0.3em] text-[#111111] border-b border-[#111111] font-light hover:text-[#E8D3C3] hover:border-[#E8D3C3] pb-1 transition-colors hidden md:flex items-center gap-2"
          >
            View All <ArrowRight size={12} strokeWidth={1} />
          </Link>
        </div>
        
        {products && products.length > 0 ? (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
          >
            {products.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-24 text-[#888888] font-light text-sm italic">
            New arrivals dropping soon - stay tuned.
          </div>
        )}
      </div>
    </section>
  );
}
