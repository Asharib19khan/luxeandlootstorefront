"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { ShoppingBag, Trash2, ArrowRight, Sparkles } from "lucide-react";

export default function CartPage() {
  const { cart, removeItem, cartTotal } = useCart();
  const total = useMemo(() => cartTotal, [cartTotal]);

  return (
    <div className="w-full min-h-screen bg-[#faf9f6] pt-12 pb-32">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        <header className="mb-12 border-b border-[#ffe4e1] pb-6 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-[#e890a6] bg-white px-4 py-1 rounded-full text-[10px] uppercase tracking-widest font-medium mb-3 border border-[#ffe4e1]">
              <Sparkles size={12} /> Shopping Bag
            </div>
            <h1 className="font-serif text-4xl text-[#4a3f35]">Your Selections</h1>
          </div>
          <Link href="/shop" className="text-xs uppercase tracking-widest text-[#e890a6] hover:underline hidden sm:block">
            Continue Browsing
          </Link>
        </header>

        {cart.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] p-16 text-center border border-[#ffe4e1] max-w-lg mx-auto shadow-sm">
            <div className="w-16 h-16 bg-[#fff5f8] rounded-full flex items-center justify-center mx-auto mb-4 text-[#e890a6]">
              <ShoppingBag size={28} />
            </div>
            <h2 className="font-serif text-2xl text-[#4a3f35] mb-2">Your Shopping Bag is Empty</h2>
            <p className="text-[#8b7355] text-sm font-light mb-8 max-w-xs mx-auto">
              Discover our exquisite collection of dainty jewelry and personalized charm creations.
            </p>
            <Link
              href="/shop"
              className="inline-flex bg-[#4a3f35] text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#e890a6] transition-colors shadow-lg shadow-[#4a3f35]/10"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  className="flex gap-6 p-6 rounded-[2rem] border border-[#ffe4e1] bg-white shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="relative w-28 h-36 bg-[#fff5f8] rounded-2xl overflow-hidden flex-shrink-0">
                    {item.image_urls?.[0] ? (
                      <Image
                        src={item.image_urls[0]}
                        alt={item.title}
                        fill
                        sizes="112px"
                        quality={100}
                        className="object-cover mix-blend-multiply opacity-90"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#e890a6] text-xs font-serif italic">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-between w-full">
                    <div>
                      <h3 className="font-serif text-xl text-[#4a3f35] mb-1">{item.title}</h3>
                      <p className="text-xs uppercase tracking-widest text-[#e890a6] font-medium mb-2">
                        {item.category}
                      </p>
                      <p className="text-xs text-[#8b7355] font-light">Quantity: {item.cartQuantity}</p>
                    </div>

                    <div className="flex justify-between items-end">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-rose-500 hover:text-rose-700 font-medium uppercase tracking-widest flex items-center gap-1 transition-colors"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                      <p className="font-serif text-lg text-[#4a3f35] font-semibold">
                        Rs. {(Number(item.price) * item.cartQuantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-[#ffe4e1] shadow-sm h-fit sticky top-28">
              <h2 className="text-[#e890a6] text-xs uppercase tracking-[0.2em] mb-6 font-medium">Order Summary</h2>

              <div className="space-y-4 text-sm font-light text-[#8b7355] mb-6 pb-6 border-b border-[#ffe4e1]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs. {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Complimentary</span>
                </div>
              </div>

              <div className="flex justify-between text-[#4a3f35] font-medium text-lg mb-8">
                <span className="font-serif">Total</span>
                <span className="font-serif text-xl">Rs. {total.toLocaleString()}</span>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-[#4a3f35] text-white py-5 tracking-[0.2em] text-xs uppercase font-medium rounded-full hover:bg-[#e890a6] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#4a3f35]/10"
              >
                Proceed to Checkout <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
