"use client";

import { useWishlist } from "@/context/WishlistContext";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addItem, setIsDrawerOpen } = useCart();

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      category: product.category,
      image_urls: product.image_urls
    });
    setIsDrawerOpen(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#FAFAFA] pt-32 pb-32 text-[#1A1A1A]">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        
        <div className="text-center mb-16">
          <h1 className="font-playfair text-4xl text-[#1A1A1A] mb-3">Your Wishlist</h1>
          <p className="text-[#1A1A1A]/50 text-sm font-light max-w-sm mx-auto">
            A curated collection of your most desired pieces.
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-20 bg-white shadow-sm border border-[#1A1A1A]/10">
            <h3 className="font-playfair text-2xl text-[#A89060] mb-4">Your vault is empty</h3>
            <p className="text-[#1A1A1A]/50 mb-8 max-w-md mx-auto">
              You haven't saved any pieces yet. Explore our collections and find something you love.
            </p>
            <Link 
              href="/shop"
              className="inline-block bg-[#1A1A1A] text-white px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#A89060] transition-colors"
            >
              Discover Creations
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            <AnimatePresence>
              {wishlist.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group flex flex-col relative"
                >
                  <button 
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-2 right-2 z-10 p-2 bg-white/80 hover:bg-red-50 text-[#1A1A1A]/50 hover:text-red-500 rounded-full transition-colors backdrop-blur-md"
                  >
                    <X size={16} />
                  </button>

                  <Link href={`/product/${product.id}`} className="flex-grow flex flex-col">
                    <div className="aspect-[4/5] bg-white overflow-hidden relative mb-6 border border-[#1A1A1A]/5">
                      {product.image_urls?.[0] ? (
                        <Image 
                          src={product.image_urls[0]} 
                          alt={product.title}
                          fill
                          className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 mix-blend-multiply opacity-90"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#1A1A1A]/30 font-playfair text-sm italic">
                          No Image
                        </div>
                      )}
                    </div>
                    
                    <div className="text-center flex-grow flex flex-col justify-between mb-4">
                      <div>
                        <h3 className="font-playfair text-lg text-[#1A1A1A] mb-1">{product.title}</h3>
                        <p className="text-[#1A1A1A]/50 text-xs uppercase tracking-[0.15em] mb-3">{product.category}</p>
                      </div>
                      <p className="text-[#A89060] text-sm tracking-wider font-bold">
                        PKR {Number(product.price).toLocaleString('en-US')}
                      </p>
                    </div>
                  </Link>

                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full border border-[#1A1A1A]/20 py-3 text-xs uppercase tracking-[0.15em] font-bold text-[#1A1A1A] flex justify-center items-center gap-2 hover:bg-[#1A1A1A] hover:text-white transition-colors"
                  >
                    <ShoppingBag size={14} /> Add To Bag
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
