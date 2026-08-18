"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";
import { TextSplitter } from "./TextSplitter";

interface FullScreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FullScreenMenu({ isOpen, onClose }: FullScreenMenuProps) {
  const menuLinks = [
    { name: "Collection", href: "/shop" },
    { name: "Charm Studio", href: "/studio" },
    { name: "La Maison", href: "/maison" },
    { name: "Client Care", href: "/account" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-3xl text-[#1A1A1A] flex flex-col justify-center items-center"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            data-cursor="close"
            className="absolute top-8 right-8 z-[110] text-[#1A1A1A]/50 hover:text-[#1A1A1A] transition-colors duration-500"
          >
            <X size={32} strokeWidth={1} />
          </button>

          {/* Background Decorative Text */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-[0.02]">
            <h1 className="font-playfair text-[20vw] leading-none whitespace-nowrap text-[#1A1A1A]">
              Luxe & Loot
            </h1>
          </div>

          <nav className="flex flex-col items-center gap-6 md:gap-10 z-10">
            {menuLinks.map((link, index) => (
              <div key={link.name} className="overflow-hidden">
                <motion.div
                  initial={{ y: "120%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "120%" }}
                  transition={{
                    duration: 0.8,
                    delay: 0.5 + index * 0.1,
                    ease: [0.33, 1, 0.68, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    data-cursor="explore"
                    className="font-playfair text-5xl md:text-8xl hover:text-[#A89060] transition-colors duration-500 italic block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              </div>
            ))}
          </nav>

          {/* Footer of Menu */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-12 w-full px-12 flex justify-between items-center text-[10px] tracking-widest uppercase font-inter text-[#1A1A1A]/50 font-bold"
          >
            <span>Luxe & Loot © 2023</span>
            <div className="flex gap-8">
              <Link href="https://www.instagram.com/luxeandloot_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" className="hover:text-[#1A1A1A] transition-colors">Instagram</Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
