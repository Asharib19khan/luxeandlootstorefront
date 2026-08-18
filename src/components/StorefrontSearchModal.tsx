"use client";

import { useState, useEffect } from "react";
import { Search, X, ArrowRight, Package } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";

type ProductResult = {
  id: string;
  title: string;
  price: number | string;
  category: string;
  image_urls?: string[];
  sku?: string;
};

export function StorefrontSearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      const supabase = createClient();
      const { data } = await supabase
        .from("products")
        .select("id, title, price, category, image_urls, sku")
        .eq("is_active", true)
        .or(`title.ilike.%${query}%,category.ilike.%${query}%,sku.ilike.%${query}%`)
        .limit(6);

      setResults((data ?? []) as ProductResult[]);
      setIsLoading(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-full max-w-2xl bg-white rounded-3xl border border-pink-200 shadow-2xl overflow-hidden relative"
        >
          {/* Header Input */}
          <div className="flex items-center px-6 py-4 border-b border-pink-100 gap-3">
            <Search className="w-5 h-5 text-pink-500 shrink-0" />
            <input
              autoFocus
              type="text"
              placeholder="Search rings, necklaces, charms, permanent kits..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-base text-slate-900 placeholder:text-slate-400 outline-none font-medium"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs uppercase tracking-widest text-slate-400 hover:text-pink-600 font-bold"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:text-pink-600 hover:bg-pink-50 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Results */}
          <div className="max-h-[60vh] overflow-y-auto p-6">
            {isLoading ? (
              <div className="py-12 text-center text-xs uppercase tracking-widest text-pink-500 font-bold animate-pulse">
                Searching Luxe Vault...
              </div>
            ) : query.trim() === "" ? (
              <div className="py-8 text-center">
                <p className="text-xs uppercase tracking-widest text-pink-500 font-bold mb-3">Popular Searches</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {["Permanent Kit", "Solitaire Ring", "Charm Bracelet", "Initial Necklace", "Couple Matching"].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-4 py-2 rounded-full bg-pink-50 hover:bg-pink-100 text-pink-700 text-xs font-bold transition-colors border border-pink-200"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ) : results.length === 0 ? (
              <div className="py-12 text-center text-slate-500 text-sm font-medium">
                No jewelry items match &quot;{query}&quot;.
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-pink-600 mb-2">
                  Found {results.length} Creations
                </p>
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    onClick={onClose}
                    className="flex items-center gap-4 p-3 rounded-2xl border border-pink-100 hover:border-pink-300 bg-slate-50/50 hover:bg-pink-50/50 transition-all group"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden relative bg-white shrink-0 border border-pink-200">
                      {product.image_urls?.[0] ? (
                        <Image
                          src={product.image_urls[0]}
                          alt={product.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-pink-400">
                          <Package size={20} />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-pink-600 truncate transition-colors">
                        {product.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium">{product.category}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-sm font-extrabold text-pink-600 font-mono">
                        Rs. {Number(product.price).toLocaleString()}
                      </span>
                      <div className="flex items-center justify-end gap-1 text-[10px] uppercase tracking-wider text-slate-400 group-hover:text-pink-600 font-bold mt-0.5">
                        View <ArrowRight size={11} />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
