"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Search, Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { FullScreenMenu } from "./FullScreenMenu";
import { StorefrontSearchModal } from "./StorefrontSearchModal";

export function TopNav() {
  const { cart, openCart } = useCart();
  const { wishlist } = useWishlist();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const totalCartCount = cart.reduce((sum, item) => sum + item.cartQuantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <>
      {/* Search Modal */}
      <StorefrontSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      
      {/* Full Screen Menu */}
      <FullScreenMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Floating Minimalist Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
        className="fixed top-0 left-0 w-full z-50 text-[#1A1A1A] pointer-events-none"
      >
        <div className="flex justify-between items-center px-4 md:px-12 py-6 md:py-8 pointer-events-auto">
          {/* Menu Trigger */}
          <button
            onClick={() => setIsMenuOpen(true)}
            data-cursor="explore"
            className="group flex flex-col gap-1.5 w-6 md:w-8 hover:w-10 transition-all duration-500"
          >
            <span className="w-full h-[1px] bg-[#1A1A1A] group-hover:w-3/4 transition-all duration-500"></span>
            <span className="w-3/4 h-[1px] bg-[#1A1A1A] group-hover:w-full transition-all duration-500"></span>
          </button>

          {/* Logo */}
          <Link
            href="/"
            data-cursor="explore"
            className="absolute left-1/2 -translate-x-1/2 font-sans font-medium uppercase text-lg sm:text-xl md:text-2xl tracking-[0.2em] hover:scale-105 transition-transform duration-700 whitespace-nowrap text-black"
          >
            Luxe & Loot
          </Link>

          {/* Actions */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-8">
            <button
              onClick={() => setIsSearchOpen(true)}
              data-cursor="explore"
              className="hover:text-[#A89060] transition-colors duration-500"
            >
              <Search size={20} strokeWidth={1} />
            </button>
            <Link
              href="/wishlist"
              data-cursor="explore"
              className="relative hover:text-[#A89060] transition-colors duration-500"
            >
              <Heart size={20} strokeWidth={1} />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-2 -right-3 text-[10px] font-sans font-bold text-[#A89060]"
                  >
                    ({wishlistCount})
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
            <button
              onClick={openCart}
              data-cursor="explore"
              className="relative hover:text-[#A89060] transition-colors duration-500"
            >
              <ShoppingBag size={20} strokeWidth={1} />
              <AnimatePresence>
                {totalCartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-2 -right-3 text-[10px] font-sans font-bold text-[#A89060]"
                  >
                    ({totalCartCount})
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>
    </>
  );
}
