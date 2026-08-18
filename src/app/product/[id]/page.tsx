"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import ProductReviews from "./ProductReviews";

type Product = {
  id: string;
  title: string;
  price: number | string;
  quantity?: number;
  category: string;
  image_urls?: string[];
  view_360_url?: string | null;
  hook_text?: string | null;
  deep_dive_description?: string | null;
  fabric_care?: string | null;
  sizing_note?: string | null;
  sku?: string | null;
  metal_type?: string | null;
  gemstone_spec?: string | null;
  weight_grams?: number | null;
  dimensions?: string | null;
  care_instructions?: string | null;
};

type MediaItem = {
  type: "3d" | "image";
  url: string;
};

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isMaterialsOpen, setIsMaterialsOpen] = useState(true);
  const [isDeliveryOpen, setIsDeliveryOpen] = useState(false);
  const [isReturnsOpen, setIsReturnsOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeMedia, setActiveMedia] = useState<number>(0);
  const { addItem } = useCart();
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function fetchProduct() {
      const { data } = await supabase.from("products").select("*").eq("id", params.id).single();
      if (data) setProduct(data);
    }
    fetchProduct();
  }, [supabase, params.id]);

  if (!product) {
    return <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center text-xs uppercase tracking-[0.2em] text-[#1A1A1A]/50">Retrieving masterpiece...</div>;
  }

  const mediaItems: MediaItem[] = [];
  if (product.view_360_url) mediaItems.push({ type: '3d', url: product.view_360_url });
  if (product.image_urls) {
    product.image_urls.forEach((url: string) => mediaItems.push({ type: 'image', url }));
  }
  const isInStock = Number(product.quantity ?? 0) > 0;

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen pb-32 text-[#1A1A1A]">
      <div className="grid grid-cols-1 lg:grid-cols-2 max-w-screen-2xl mx-auto">
        
        {/* Visual Showcase with Thumbnails */}
        <div className="flex h-[60vh] lg:h-[calc(100vh-80px)] lg:sticky lg:top-[80px]">
          
          {/* Thumbnails (Hidden on mobile) */}
          <div className="hidden lg:flex flex-col gap-4 p-6 overflow-y-auto w-[120px] bg-[#FAFAFA] border-r border-[#1A1A1A]/10 shrink-0">
            {mediaItems.map((item, index) => (
              <button 
                key={index}
                onClick={() => setActiveMedia(index)}
                className={`relative aspect-[4/5] w-full overflow-hidden border transition-all duration-300 ${activeMedia === index ? 'border-[#A89060] shadow-sm' : 'border-transparent opacity-50 hover:opacity-100'}`}
              >
                {item.type === '3d' ? (
                  <div className="w-full h-full bg-white flex items-center justify-center text-[8px] uppercase tracking-widest text-[#1A1A1A]/50 border border-[#1A1A1A]/5">
                    3D View
                  </div>
                ) : (
                  <div className="w-full h-full bg-white border border-[#1A1A1A]/5 absolute inset-0">
                    <Image src={item.url} alt={`Thumbnail ${index}`} fill className="object-cover opacity-90 mix-blend-multiply" />
                  </div>
                )}
              </button>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="bg-white relative flex-1 flex items-center justify-center overflow-hidden border-r border-[#1A1A1A]/10"
          >
            {mediaItems.length > 0 ? (
              mediaItems[activeMedia].type === '3d' ? (
                <div className="w-full h-full flex items-center justify-center bg-[#FAFAFA]/50">
                  <div className="text-[10px] text-[#1A1A1A]/50 uppercase tracking-[0.2em] text-center">
                    3D View Unavailable<br/>(Cinematic Mode Active)
                  </div>
                </div>
              ) : (
                <Image 
                  src={mediaItems[activeMedia].url} 
                  alt={product.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  quality={100}
                  className="object-cover opacity-90 mix-blend-multiply"
                />
              )
            ) : (
              <div className="text-[#1A1A1A]/50 font-playfair italic text-sm">Image Unavailable</div>
            )}
            {/* Cinematic grain overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFA] via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>

        {/* Product Details Concierge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col justify-center px-8 lg:px-24 py-16 lg:py-0 min-h-[calc(100vh-80px)] text-[#1A1A1A]"
        >
          <div className="uppercase tracking-[0.2em] text-[#1A1A1A]/50 text-[10px] mb-4">{product.category}</div>
          <h1 className="text-4xl md:text-5xl font-playfair text-[#1A1A1A] mb-6 leading-tight drop-shadow-sm">{product.title}</h1>
          <div className="text-lg tracking-wider text-[#A89060] mb-12 font-bold">
            PKR {Number(product.price).toLocaleString("en-US", { minimumFractionDigits: 0 })}
          </div>
          
          {product.hook_text && (
            <p className="text-[#1A1A1A]/90 font-medium mb-6 leading-relaxed">{product.hook_text}</p>
          )}
          {product.deep_dive_description && (
            <p className="text-[#1A1A1A]/60 mb-12 text-sm leading-relaxed font-light">{product.deep_dive_description}</p>
          )}
          
          {/* Actions with Magnetic/Scale Physics */}
          <div className="flex flex-col gap-4 mb-16">
            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() =>
                addItem({
                  id: product.id,
                  title: product.title,
                  price: Number(product.price),
                  category: product.category,
                  image_urls: product.image_urls,
                })
              }
              disabled={!isInStock}
              className="w-full bg-[#1A1A1A] text-white font-bold tracking-[0.15em] text-xs uppercase py-5 hover:bg-[#A89060] transition-colors disabled:cursor-not-allowed disabled:opacity-50 shadow-lg shadow-black/10"
            >
              {isInStock ? "Place in Shopping Bag" : "Out of Stock"}
            </motion.button>
            <div className="grid grid-cols-2 gap-4">
              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setIsSizeGuideOpen(true)}
                className="w-full border border-[#1A1A1A]/20 text-[#1A1A1A] font-medium tracking-[0.15em] text-[10px] uppercase py-3.5 hover:bg-[#1A1A1A]/5 hover:border-[#1A1A1A] transition-colors"
              >
                📏 Size & Fit Guide
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() =>
                  window.location.href = `mailto:care@luxeandloot.pk?subject=Inquiry:%20${encodeURIComponent(product.title)}`
                }
                className="w-full border border-[#1A1A1A]/20 text-[#1A1A1A] font-medium tracking-[0.15em] text-[10px] uppercase py-3.5 hover:bg-[#1A1A1A]/5 hover:border-[#1A1A1A] transition-colors"
              >
                💬 Speak to Advisor
              </motion.button>
            </div>
          </div>
          
          {/* Accordions */}
          <div className="border-t border-[#1A1A1A]/10 mt-12">
            
            {/* 1. Specifications */}
            <div className="border-b border-[#1A1A1A]/10">
              <button 
                onClick={() => setIsMaterialsOpen(!isMaterialsOpen)} 
                className="w-full py-6 flex justify-between items-center text-xs uppercase tracking-[0.15em] font-medium text-[#1A1A1A]/80 hover:text-[#1A1A1A] transition-colors"
              >
                Specifications
                <span className="text-lg font-light text-[#A89060]">{isMaterialsOpen ? "-" : "+"}</span>
              </button>
              <AnimatePresence>
                {isMaterialsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 text-sm text-[#1A1A1A]/60 leading-relaxed font-light">
                      <ul className="space-y-2 mb-4">
                        {product.metal_type && (
                          <li className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                            <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/50 font-medium">Metal & Purity</span>
                            <span className="font-playfair font-bold text-[#A89060]">{product.metal_type}</span>
                          </li>
                        )}
                        {product.gemstone_spec && (
                          <li className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                            <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/50 font-medium">Gemstone / Diamond</span>
                            <span className="font-medium text-[#1A1A1A]">{product.gemstone_spec}</span>
                          </li>
                        )}
                        {product.weight_grams && (
                          <li className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                            <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/50 font-medium">Precious Weight</span>
                            <span className="font-mono text-[#1A1A1A]">{product.weight_grams} grams</span>
                          </li>
                        )}
                        {product.dimensions && (
                          <li className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                            <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/50 font-medium">Dimensions</span>
                            <span className="font-mono text-[#1A1A1A]">{product.dimensions}</span>
                          </li>
                        )}
                        <li className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                          <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/50">Availability</span>
                          <span>{isInStock ? `${product.quantity ?? 0} in stock` : "Out of stock"}</span>
                        </li>
                        {product.sku && (
                          <li className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                            <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/50 font-medium">Master SKU</span>
                            <span className="font-mono text-xs">{product.sku}</span>
                          </li>
                        )}
                        <li className="flex justify-between border-b border-[#1A1A1A]/5 pb-2">
                          <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/50">Category</span>
                          <span>{product.category}</span>
                        </li>
                      </ul>
                      {(product.care_instructions || product.fabric_care) && (
                        <div className="mt-4 p-4 bg-[#FAFAFA] border border-[#1A1A1A]/10 text-xs text-[#1A1A1A]/70">
                          <p className="font-bold text-[#A89060] uppercase tracking-widest text-[9px] mb-2">Care & Preservation</p>
                          <p>{product.care_instructions || product.fabric_care}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. Product Details */}
            <div className="border-b border-[#1A1A1A]/10">
              <button 
                onClick={() => setIsDeliveryOpen(!isDeliveryOpen)} 
                className="w-full py-6 flex justify-between items-center text-xs uppercase tracking-[0.15em] font-medium text-[#1A1A1A]/80 hover:text-[#1A1A1A] transition-colors"
              >
                Product Details
                <span className="text-lg font-light text-[#A89060]">{isDeliveryOpen ? "-" : "+"}</span>
              </button>
              <AnimatePresence>
                {isDeliveryOpen && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 text-sm text-[#1A1A1A]/60 leading-relaxed font-light flex flex-col gap-4">
                      <p>
                        {product.deep_dive_description || "More product details will appear here once they are added from the admin portal."}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Delivery & Returns */}
            <div className="border-b border-[#1A1A1A]/10">
              <button 
                onClick={() => setIsReturnsOpen(!isReturnsOpen)}
                className="w-full py-6 flex justify-between items-center text-xs uppercase tracking-[0.15em] font-medium text-[#1A1A1A]/80 hover:text-[#1A1A1A] transition-colors"
              >
                Delivery & Returns
                <span className="text-lg font-light text-[#A89060]">{isReturnsOpen ? "-" : "+"}</span>
              </button>
              <AnimatePresence>
                {isReturnsOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 text-sm text-[#1A1A1A]/60 leading-relaxed font-light">
                      Complimentary shipping is available on all orders. Cash on Delivery orders are confirmed after checkout and prepared for dispatch by the Luxe & Loot team.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. Client Experiences & Reviews */}
            <ProductReviews productId={product.id} />

          </div>
        </motion.div>
      </div>

      {/* Luxury Size & Fit Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/20 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white/95 backdrop-blur-3xl p-8 md:p-10 max-w-lg w-full border border-[#1A1A1A]/10 shadow-2xl relative text-[#1A1A1A]"
            >
              <div className="flex justify-between items-center pb-4 border-b border-[#1A1A1A]/10 mb-6">
                <h3 className="font-playfair text-2xl text-[#A89060]">Luxury Sizing Concierge</h3>
                <button
                  onClick={() => setIsSizeGuideOpen(false)}
                  className="text-xs uppercase tracking-widest text-[#1A1A1A]/50 hover:text-[#1A1A1A] p-2"
                >
                  ✕ Close
                </button>
              </div>

              <div className="space-y-6 text-xs text-[#1A1A1A]/70 leading-relaxed">
                <div>
                  <h4 className="font-playfair text-sm text-[#A89060] font-bold mb-1">Rings Sizing (US Standard)</h4>
                  <p>Measure the inner diameter of an existing ring or wrap a thin strip of paper around your finger joint.</p>
                  <div className="grid grid-cols-3 gap-2 mt-3 text-center font-mono">
                    <div className="bg-[#FAFAFA] p-2 border border-[#1A1A1A]/5">US 6 — 16.5mm</div>
                    <div className="bg-[#FAFAFA] p-2 border border-[#1A1A1A]/5">US 7 — 17.3mm</div>
                    <div className="bg-[#FAFAFA] p-2 border border-[#1A1A1A]/5">US 8 — 18.2mm</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-playfair text-sm text-[#A89060] font-bold mb-1">Permanent Bracelets & Chains</h4>
                  <p>All Luxe & Loot chains feature a 2-inch extender chain for tailored fit flexibility.</p>
                </div>

                <div className="pt-4 border-t border-[#1A1A1A]/10 text-center">
                  <p className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 font-bold">Need Custom Adjustments?</p>
                  <p className="mt-1 font-playfair text-[#A89060]">Email care@luxeandloot.pk for custom bespoke lengths.</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
