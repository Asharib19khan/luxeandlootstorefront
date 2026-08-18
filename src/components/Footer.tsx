"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const supabase = createClient();
      const { error } = await supabase.from("newsletter_subscribers").insert({
        email: email.trim().toLowerCase(),
      });

      if (error) {
        if (error.code === "23505") { // Unique violation
          setStatus("success");
          setMessage("You are already part of the Inner Circle.");
        } else {
          setStatus("error");
          setMessage("Could not subscribe right now. Please try again.");
        }
      } else {
        setStatus("success");
        setMessage("Welcome to the Inner Circle.");
        setEmail("");
      }
    } catch {
      setStatus("error");
      setMessage("An unexpected error occurred.");
    }
  };

  return (
    <footer className="bg-[#111111] text-white pt-24 pb-12 mt-auto border-t border-[#333333]">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-8 pb-20 border-b border-[#333333]">
        
        {/* Brand & Newsletter Column */}
        <div className="md:col-span-5 flex flex-col pr-8">
          <div>
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif tracking-widest text-[2rem] font-normal text-white">
                By Meeral
              </span>
            </Link>
            <p className="text-[#888888] text-xs leading-relaxed max-w-sm mb-6 font-light tracking-wide">
              The pinnacle of modern haute joaillerie. Uncompromising elegance, crafted for the extraordinary.
            </p>
          </div>

        </div>

        {/* Main Categories Section */}
        <div className="md:col-span-4 flex flex-col items-center">
          <h3 className="text-[10px] uppercase tracking-[0.3em] font-light text-[#E8D3C3] mb-8 text-center w-full">The Maison</h3>
          <div className="flex flex-row w-full justify-between gap-4">
            
            {/* Left: Matching Jewellery */}
            <div className="flex-1">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-light text-white mb-6">Matching Jewellery</h4>
              <ul className="space-y-4 text-xs font-light tracking-wider text-[#888888] capitalize">
                <li><Link href="/shop?category=matching%20bracelets" className="hover:text-white transition-colors">Matching Bracelets</Link></li>
                <li><Link href="/shop?category=matching%20necklace" className="hover:text-white transition-colors">Matching Necklace</Link></li>
                <li><Link href="/shop?category=matching%20rings" className="hover:text-white transition-colors">Matching Rings</Link></li>
                <li><Link href="/shop?category=matching%20personalised%20jewellery" className="hover:text-white transition-colors">Matching Personalised</Link></li>
              </ul>
            </div>

            {/* Right: Jewellery */}
            <div className="flex-1">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-light text-white mb-6">Jewellery</h4>
              <ul className="space-y-4 text-xs font-light tracking-wider text-[#888888] capitalize">
                <li><Link href="/shop?category=earrings" className="hover:text-white transition-colors">Earrings</Link></li>
                <li><Link href="/shop?category=rings" className="hover:text-white transition-colors">Rings</Link></li>
                <li><Link href="/shop?category=necklaces" className="hover:text-white transition-colors">Necklaces</Link></li>
                <li><Link href="/shop?category=personalised%20jewellery" className="hover:text-white transition-colors">Personalised</Link></li>
                <li><Link href="/shop?category=charm%20bar" className="hover:text-white transition-colors">Charm Bar</Link></li>
                <li><Link href="/shop?category=permanent%20bracelets" className="hover:text-white transition-colors">Permanent Bracelets</Link></li>
                <li><Link href="/shop?category=bracelets" className="hover:text-white transition-colors">Bracelets</Link></li>
              </ul>
            </div>

          </div>
        </div>

        {/* Contact Concierge */}
        <div className="md:col-span-3">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-light text-[#E8D3C3]">Concierge Services</h3>
            <a 
              href="https://www.instagram.com/luxeandloot_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
              target="_blank" 
              rel="noreferrer"
              className="text-[#E8D3C3] hover:text-white transition-colors"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>
          </div>
          <div className="space-y-4 text-xs font-light tracking-wider text-[#888888]">
            <p>care@luxeandloot.pk</p>
            <p>+92 300 0000000</p>
          </div>
        </div>

      </div>
      
      {/* Bottom Bar */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.2em] uppercase text-[#666666] font-light">
        <p>&copy; 2023 Luxe & Loot. All Rights Reserved.</p>
        <div className="flex gap-8 mt-6 md:mt-0">
          <Link href="/shop" className="hover:text-white transition-colors">Privacy</Link>
          <Link href="/checkout" className="hover:text-white transition-colors">Terms</Link>
          <Link href="/track-order" className="hover:text-white transition-colors">Legal</Link>
        </div>
      </div>
    </footer>
  );
}
