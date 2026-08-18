"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useEffect } from "react";
import Image from "next/image";

export function CartDrawer() {
  const { cart, cartTotal, isCartOpen, closeCart, removeItem } = useCart();

  // Prevent scrolling when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white/80 backdrop-blur-3xl border-l border-[#1A1A1A]/10 shadow-2xl z-[101] flex flex-col text-[#1A1A1A]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-8 border-b border-[#1A1A1A]/10">
              <h2 className="font-playfair text-2xl tracking-tight">Shopping Bag</h2>
              <button 
                onClick={closeCart}
                className="hover:rotate-90 hover:text-[#A89060] transition-all duration-300"
              >
                <X size={24} strokeWidth={1} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag size={48} strokeWidth={0.5} className="mb-6 text-[#1A1A1A]/30" />
                  <p className="text-[#1A1A1A]/50 tracking-[0.1em] uppercase text-xs mb-8">
                    Your bag is currently empty
                  </p>
                  <button 
                    onClick={closeCart}
                    className="border-b border-[#1A1A1A] text-xs uppercase tracking-[0.15em] pb-1 hover:text-[#A89060] hover:border-[#A89060] transition-colors"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 rounded-2xl border border-[#1A1A1A]/10 bg-[#FAFAFA]/80 p-3 hover:border-[#1A1A1A]/20 transition-colors">
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white border border-[#1A1A1A]/5">
                        {item.image_urls?.[0] ? (
                          <Image src={item.image_urls[0]} alt={item.title} fill className="object-cover opacity-90 mix-blend-multiply" />
                        ) : null}
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <p className="text-sm font-medium">{item.title}</p>
                          <p className="text-xs uppercase tracking-[0.2em] text-[#1A1A1A]/50">Qty {item.cartQuantity}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-playfair text-[#A89060]">PKR {(item.price * item.cartQuantity).toLocaleString()}</span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/30 hover:text-[#ef4444]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-8 border-t border-[#1A1A1A]/10 bg-white/90 backdrop-blur-xl">
              <div className="flex justify-between items-center mb-6 text-sm uppercase tracking-[0.1em] font-medium">
                <span>Subtotal</span>
                <span className="text-[#A89060] font-playfair text-lg">PKR {cartTotal.toLocaleString()}</span>
              </div>
              <p className="text-xs text-[#1A1A1A]/50 font-light mb-6">
                Complimentary shipping and returns on all orders.
              </p>
              <Link 
                href="/checkout"
                onClick={closeCart}
                className="block w-full bg-[#1A1A1A] text-white text-center uppercase tracking-[0.2em] text-xs py-5 font-bold hover:bg-[#A89060] transition-colors shadow-lg shadow-black/10"
              >
                Proceed to Checkout
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
