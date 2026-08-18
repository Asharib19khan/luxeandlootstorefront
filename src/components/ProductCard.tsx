"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Check, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { createClient } from "@/lib/supabase/client";
import { motion } from "framer-motion";
import { useWishlist } from "@/context/WishlistContext";

export type ProductCardProps = {
  id: string;
  title: string;
  price: number | string;
  category: string;
  image_urls?: string[];
  metal_type?: string;
  gemstone_spec?: string;
  sku?: string;
};

export function ProductCard({ product }: { product: ProductCardProps }) {
  const { addItem, openCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const isWishlisted = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsAdding(true);
    addItem({
      id: product.id,
      title: product.title,
      price: Number(product.price),
      category: product.category,
      image_urls: product.image_urls,
    });

    setTimeout(() => {
      setIsAdding(false);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
      openCart();
    }, 300);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const imageUrl = product.image_urls?.[0];
  const secondaryImageUrl = product.image_urls?.[1] || imageUrl;

  return (
    <Link href={`/product/${product.id}`} className="group block relative cursor-pointer">
      <div className="aspect-[4/5] bg-[#FAFAFA] overflow-hidden relative mb-6 transition-all duration-700">
        
        {/* Main Image & Crossfade Hover */}
        {imageUrl ? (
          <>
            <Image
              src={imageUrl}
              alt={product.title}
              fill
              priority
              className="object-cover transition-all duration-1000 opacity-100 group-hover:opacity-0"
            />
            <Image
              src={secondaryImageUrl || imageUrl}
              alt={`${product.title} detailed view`}
              fill
              className="object-cover transition-all duration-1000 opacity-0 group-hover:opacity-100 absolute inset-0 scale-105 group-hover:scale-100"
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#888888] bg-[#FAFAFA]">
            <span className="text-[10px] uppercase font-light tracking-widest text-center px-4">Luxe Creation</span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <span className="text-[9px] font-light uppercase tracking-[0.3em] text-[#111111] bg-white/80 backdrop-blur-md px-3 py-1">
            {product.category || "Jewelry"}
          </span>

          <button
            onClick={handleToggleWishlist}
            className="pointer-events-auto text-[#111111] hover:text-[#E8D3C3] transition-colors"
            aria-label="Wishlist"
          >
            <Heart
              size={18}
              strokeWidth={1}
              className={isWishlisted ? "fill-[#E8D3C3] text-[#E8D3C3]" : ""}
            />
          </button>
        </div>

        {/* Quick Add Button Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95, y: 2 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            onClick={handleQuickAdd}
            disabled={isAdding}
            className={`w-full py-4 text-[10px] uppercase tracking-[0.3em] font-light flex items-center justify-center gap-2 border-t border-[#E5E5E5] ${
              justAdded
                ? "bg-[#111111] text-white"
                : "bg-white/95 backdrop-blur-md hover:bg-[#111111] text-[#111111] hover:text-white"
            }`}
          >
            {justAdded ? (
              <>
                <Check size={14} strokeWidth={1} /> Added
              </>
            ) : isAdding ? (
              "Securing..."
            ) : (
              <>
                <ShoppingBag size={14} strokeWidth={1} /> Add to Bag
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Title & Pricing */}
      <div className="text-center">
        <h3 className="font-serif text-xl font-normal text-[#111111] mb-2 truncate px-2">
          {product.title}
        </h3>
        <div className="flex flex-col items-center justify-center gap-1">
          <span className="text-[11px] font-light tracking-[0.2em] text-[#666666]">
            PKR {Number(product.price).toLocaleString()}
          </span>
          {(product.metal_type || product.gemstone_spec) && (
            <span className="text-[9px] uppercase tracking-widest font-light text-[#888888] flex items-center gap-1">
              <Sparkles size={10} strokeWidth={1} />
              {product.metal_type || product.gemstone_spec}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
