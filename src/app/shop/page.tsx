"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { getClientCache, setClientCache } from "@/lib/cache";
import { CATEGORY_HIERARCHY } from "@/lib/taxonomy";
import { SlidersHorizontal, ChevronDown } from "lucide-react";

type Product = {
  id: string;
  title: string;
  price: number | string;
  quantity?: number;
  category: string;
  image_urls?: string[];
  created_at?: string;
  is_best_selling?: boolean;
  is_new_arrival?: boolean;
};

const priceFilters = [
  { label: "All prices", value: "all" },
  { label: "Under Rs. 1,500", value: "under-1500" },
  { label: "Rs. 1,500 - Rs. 3,000", value: "1500-3000" },
  { label: "Over Rs. 5,000", value: "over-5000" },
] as const;

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPriceFilter, setSelectedPriceFilter] = useState<(typeof priceFilters)[number]["value"]>("all");
  const [sortBy, setSortBy] = useState("recommended");
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    // Check if category is passed via URL
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("category");
      if (cat) {
        setSelectedCategory(decodeURIComponent(cat));
      }
    }
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      setIsLoading(true);
      setLoadError(null);

      const cached = getClientCache<Product[]>("shop-products");
      if (cached) {
        setProducts(cached);
        setIsLoading(false);
        return;
      }

      const { data, error } = await supabase.from("products").select("*").eq("is_active", true);
      if (error) {
        setLoadError("We could not load the collection. Please refresh and try again.");
        setProducts([]);
        setIsLoading(false);
        return;
      }
      if (data) {
        setProducts(data);
        setClientCache("shop-products", data);
      }
      setIsLoading(false);
    }
    fetchProducts();
  }, [supabase]);

  const visibleProducts = useMemo(() => {
    return [...products]
      .filter((product) => {
        if (selectedCategory === "All") return true;
        
        // If a main category is selected, check if the product's category belongs to it
        if (CATEGORY_HIERARCHY[selectedCategory as keyof typeof CATEGORY_HIERARCHY]) {
          return CATEGORY_HIERARCHY[selectedCategory as keyof typeof CATEGORY_HIERARCHY].includes(product.category);
        }
        
        return product.category === selectedCategory;
      })
      .filter((product) => {
        const price = Number(product.price);
        if (selectedPriceFilter === "under-1500") return price < 1500;
        if (selectedPriceFilter === "1500-3000") return price >= 1500 && price <= 3000;
        if (selectedPriceFilter === "over-5000") return price > 5000;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return Number(a.price) - Number(b.price);
        if (sortBy === "price-high") return Number(b.price) - Number(a.price);
        if (sortBy === "newest") {
          return new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime();
        }
        if (sortBy === "best-selling") {
          return Number(Boolean(b.is_best_selling)) - Number(Boolean(a.is_best_selling));
        }
        return Number(Boolean(b.is_new_arrival)) - Number(Boolean(a.is_new_arrival));
      });
  }, [products, selectedCategory, selectedPriceFilter, sortBy]);

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen pt-32 pb-32 text-[#1A1A1A]">
      <header className="mb-12 px-6 lg:px-12 text-center">
        <h1 className="text-4xl lg:text-5xl font-playfair mb-6">The Vault</h1>
        <p className="text-[#1A1A1A]/60 max-w-2xl mx-auto font-light leading-relaxed">
          Discover a selection of our most exquisite creations. Each piece is meticulously crafted 
          to be waterproof and tarnish-free, designed for your everyday magic.
        </p>
      </header>

      {/* Utilities Bar */}
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 mb-12 border-y border-[#1A1A1A]/10 py-4 flex justify-between items-center bg-[#FAFAFA]/70 sticky top-[80px] z-40 backdrop-blur-3xl">
        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] hover:text-[#A89060] transition-colors font-medium text-[#1A1A1A]"
        >
          <SlidersHorizontal size={16} strokeWidth={1.5} />
          {isFilterOpen ? "Hide Filters" : "Show Filters"}
        </button>
        
        <div className="text-xs uppercase tracking-[0.15em] text-[#1A1A1A]/60 flex items-center gap-2 hover:text-[#A89060] transition-colors">
          <label htmlFor="sort-products">Sort By</label>
          <select
            id="sort-products"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="bg-transparent text-[#1A1A1A] focus:outline-none cursor-pointer"
          >
            <option value="recommended" className="bg-white">Recommended</option>
            <option value="newest" className="bg-white">Newest</option>
            <option value="best-selling" className="bg-white">Best Selling</option>
            <option value="price-low" className="bg-white">Price Low to High</option>
            <option value="price-high" className="bg-white">Price High to Low</option>
          </select>
          <ChevronDown size={14} />
        </div>
      </div>

      <main className="max-w-screen-2xl mx-auto px-6 lg:px-12 flex items-start gap-12">
        
        {/* Advanced Filter Sidebar */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.aside 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block flex-shrink-0 overflow-hidden"
            >
              <div className="w-[280px] pr-8">
                <div className="mb-8 pb-8 border-b border-[#1A1A1A]/10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xs uppercase tracking-[0.15em] font-medium text-[#1A1A1A]">Categories</h3>
                    <button
                      onClick={() => setSelectedCategory("All")}
                      className={`text-[10px] uppercase tracking-widest ${selectedCategory === "All" ? "text-[#A89060] font-bold" : "text-[#1A1A1A]/40 hover:text-[#1A1A1A]"}`}
                    >
                      Clear
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    {Object.entries(CATEGORY_HIERARCHY).map(([mainCategory, subCategories]) => (
                      <div key={mainCategory}>
                        <button 
                          onClick={() => setSelectedCategory(mainCategory)}
                          className={`text-[10px] uppercase tracking-[0.2em] mb-3 text-left transition-colors hover:text-[#A89060] ${
                            selectedCategory === mainCategory ? "text-[#A89060] font-bold" : "text-[#1A1A1A] font-bold"
                          }`}
                        >
                          {mainCategory}
                        </button>
                        <div className="space-y-2.5 pl-3 border-l border-[#1A1A1A]/5">
                          {subCategories.map((subCategory) => (
                            <button
                              key={subCategory}
                              onClick={() => setSelectedCategory(subCategory)}
                              className={`block text-left text-sm transition-colors hover:text-[#A89060] capitalize ${
                                selectedCategory === subCategory ? "text-[#A89060] font-medium" : "text-[#1A1A1A]/60"
                              }`}
                            >
                              {subCategory}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-[0.15em] font-medium mb-6 text-[#1A1A1A]">Price</h3>
                  <div className="space-y-3 text-sm font-light text-[#1A1A1A]/60">
                    {priceFilters.map((filter) => (
                      <button
                        key={filter.value}
                        onClick={() => setSelectedPriceFilter(filter.value)}
                        className={`block text-left transition-colors hover:text-[#A89060] ${
                          selectedPriceFilter === filter.value ? "text-[#A89060] font-medium" : ""
                        }`}
                      >
                        {filter.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="text-center py-32 text-[#A89060] uppercase tracking-[0.2em] text-xs font-medium">
              Curating the collection...
            </div>
          ) : loadError ? (
            <div className="text-center py-40 flex flex-col items-center justify-center">
              <h2 className="text-3xl font-playfair mb-6">Collection Unavailable</h2>
              <p className="text-[#1A1A1A]/60 max-w-md mx-auto font-light">{loadError}</p>
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="text-center py-40 flex flex-col items-center justify-center">
              <h2 className="text-3xl font-playfair mb-6">The Vault is Empty</h2>
              <p className="text-[#1A1A1A]/60 max-w-md mx-auto font-light">
                No pieces match the selected filters. Clear the filters or check back soon.
              </p>
            </div>
          ) : (
            <motion.div 
              layout
              className={`grid grid-cols-1 sm:grid-cols-2 ${isFilterOpen ? 'lg:grid-cols-2 xl:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4'} gap-x-8 gap-y-16 transition-all duration-500`}
            >
              {visibleProducts.map((product, index) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                  className="group cursor-pointer flex flex-col"
                >
                  <Link href={`/product/${product.id}`} className="flex-grow flex flex-col">
                    <div className="aspect-[4/5] bg-white overflow-hidden relative mb-6 shadow-sm border border-[#1A1A1A]/5">
                      {product.image_urls?.[0] ? (
                        <Image 
                          src={product.image_urls[0]} 
                          alt={product.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          quality={100}
                          className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 mix-blend-multiply opacity-90"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#1A1A1A]/30 font-playfair text-sm italic">
                          No Image
                        </div>
                      )}
                      
                      {/* Subtle Hover Overlay */}
                      <div className="absolute inset-0 bg-[#A89060]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    
                    <div className="text-center flex-grow flex flex-col justify-between">
                      <div>
                        <h3 className="font-playfair text-lg text-[#1A1A1A] mb-1 group-hover:text-[#A89060] transition-colors duration-300">
                          {product.title}
                        </h3>
                        <p className="text-[#1A1A1A]/50 text-xs uppercase tracking-[0.15em] mb-3">
                          {product.category}
                        </p>
                      </div>
                      <p className="text-[#A89060] text-sm tracking-wider">
                        PKR {Number(product.price).toLocaleString('en-US', { minimumFractionDigits: 0 })}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
