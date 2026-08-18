"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { Plus, Check, ArrowRight, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type BaseType = { id: string; name: string; price: number; image_url: string };
type CharmType = { id: string; name: string; price: number; image_url: string };

export default function CharmStudio() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedBase, setSelectedBase] = useState<BaseType | null>(null);
  const [selectedCharms, setSelectedCharms] = useState<CharmType[]>([]);
  const [bases, setBases] = useState<BaseType[]>([]);
  const [charms, setCharms] = useState<CharmType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { addItem } = useCart();
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      const [basesRes, charmsRes] = await Promise.all([
        supabase.from("studio_bases").select("*").eq("is_active", true),
        supabase.from("studio_charms").select("*").eq("is_active", true)
      ]);
      if (basesRes.data) setBases(basesRes.data);
      if (charmsRes.data) setCharms(charmsRes.data);
      setIsLoading(false);
    }
    fetchData();
  }, [supabase]);

  const handleToggleCharm = (charm: CharmType) => {
    if (selectedCharms.find(c => c.id === charm.id)) {
      setSelectedCharms(selectedCharms.filter(c => c.id !== charm.id));
    } else {
      setSelectedCharms([...selectedCharms, charm]);
    }
  };

  const totalPrice = (selectedBase?.price || 0) + selectedCharms.reduce((acc, curr) => acc + curr.price, 0);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center justify-center text-[#1A1A1A]">
        <Loader2 className="animate-spin mb-4 text-[#A89060]" size={24} />
        <div className="text-xs uppercase tracking-[0.2em] text-[#1A1A1A]/50">Preparing The Studio...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-32 pb-32 w-full text-[#1A1A1A]">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Visualizer Panel */}
        <div className="lg:w-1/2 lg:sticky lg:top-32 h-[50vh] lg:h-[70vh] bg-white border border-[#1A1A1A]/5 flex items-center justify-center relative overflow-hidden shadow-sm">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center mix-blend-multiply" />
          
          <AnimatePresence mode="wait">
            {!selectedBase ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center z-10"
              >
                <div className="font-playfair italic text-2xl text-[#1A1A1A]/50 mb-4">Awaiting Your Vision</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/50">Select a base to begin</div>
              </motion.div>
            ) : (
              <motion.div 
                key="builder"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative w-full h-full flex flex-col items-center justify-center p-12 z-10"
              >
                {/* Simulated Jewelry View */}
                <div className="w-64 h-64 border border-[#1A1A1A]/10 rounded-full relative shadow-[0_0_50px_rgba(168,144,96,0.05)] flex items-end justify-center pb-8 bg-gradient-to-b from-transparent to-white/70 backdrop-blur-sm">
                  <div className="absolute -top-4 text-[10px] uppercase tracking-[0.2em] bg-white text-[#A89060] px-4 py-1 border border-[#1A1A1A]/10 shadow-sm">{selectedBase.name}</div>
                  
                  {/* Charms visualization */}
                  <div className="flex gap-2">
                    <AnimatePresence>
                      {selectedCharms.map((charm, idx) => (
                        <motion.div 
                          key={charm.id}
                          initial={{ y: -20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: 20, opacity: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="w-10 h-10 rounded-full bg-white border border-[#1A1A1A]/10 shadow-lg relative overflow-hidden flex items-center justify-center"
                        >
                          <Image src={charm.image_url} alt={charm.name} fill className="object-cover opacity-90 mix-blend-multiply" />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Configuration Panel */}
        <div className="lg:w-1/2 flex flex-col">
          <header className="mb-16">
            <h1 className="text-4xl md:text-5xl font-playfair mb-4 text-[#A89060]">The Charm Studio</h1>
            <p className="text-[#1A1A1A]/60 font-light leading-relaxed">
              Curate your own unique masterpiece. Select a foundation, add personal charms, and create a signature piece that tells your story.
            </p>
          </header>

          <div className="flex items-center gap-4 mb-12 border-b border-[#1A1A1A]/10 pb-4 text-xs uppercase tracking-[0.15em]">
            <button onClick={() => setStep(1)} className={`pb-4 border-b-2 transition-colors ${step === 1 ? 'border-[#A89060] text-[#1A1A1A]' : 'border-transparent text-[#1A1A1A]/40 hover:text-[#1A1A1A]'} -mb-[18px]`}>1. Base</button>
            <span className="text-[#1A1A1A]/20">/</span>
            <button onClick={() => selectedBase && setStep(2)} className={`pb-4 border-b-2 transition-colors ${step === 2 ? 'border-[#A89060] text-[#1A1A1A]' : 'border-transparent text-[#1A1A1A]/40 hover:text-[#1A1A1A]'} ${!selectedBase ? 'opacity-50 cursor-not-allowed' : ''} -mb-[18px]`}>2. Charms</button>
            <span className="text-[#1A1A1A]/20">/</span>
            <button onClick={() => selectedBase && setStep(3)} className={`pb-4 border-b-2 transition-colors ${step === 3 ? 'border-[#A89060] text-[#1A1A1A]' : 'border-transparent text-[#1A1A1A]/40 hover:text-[#1A1A1A]'} ${!selectedBase ? 'opacity-50 cursor-not-allowed' : ''} -mb-[18px]`}>3. Review</button>
          </div>

          <div className="flex-1">
            <AnimatePresence mode="wait">
              
              {/* Step 1: Base */}
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  {bases.length === 0 ? (
                    <div className="p-8 text-center border border-dashed border-[#1A1A1A]/10 text-[#1A1A1A]/50 font-light text-sm">No foundations available at the moment.</div>
                  ) : bases.map(base => (
                    <div 
                      key={base.id} 
                      onClick={() => { setSelectedBase(base); setStep(2); }}
                      className={`flex items-center gap-6 p-4 border transition-all cursor-pointer group hover:border-[#A89060] bg-white ${selectedBase?.id === base.id ? 'border-[#A89060] shadow-sm' : 'border-[#1A1A1A]/5'}`}
                    >
                      <div className="w-20 h-20 relative overflow-hidden bg-white shrink-0 border border-[#1A1A1A]/5">
                        <Image src={base.image_url} alt={base.name} fill className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-playfair text-lg mb-1">{base.name}</h3>
                        <p className="text-xs text-[#A89060] uppercase tracking-widest">PKR {base.price}</p>
                      </div>
                      <div className="w-8 h-8 rounded-full border border-[#1A1A1A]/10 flex items-center justify-center group-hover:bg-[#A89060] group-hover:text-white group-hover:border-[#A89060] transition-colors text-[#1A1A1A]/30">
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Step 2: Charms */}
              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-2 gap-4"
                >
                  {charms.length === 0 ? (
                    <div className="col-span-2 p-8 text-center border border-dashed border-[#1A1A1A]/10 text-[#1A1A1A]/50 font-light text-sm">No charms available at the moment.</div>
                  ) : charms.map(charm => {
                    const isSelected = selectedCharms.find(c => c.id === charm.id);
                    return (
                      <div 
                        key={charm.id} 
                        onClick={() => handleToggleCharm(charm)}
                        className={`flex flex-col border transition-all cursor-pointer group hover:border-[#A89060] bg-white ${isSelected ? 'border-[#A89060] shadow-sm' : 'border-[#1A1A1A]/5'}`}
                      >
                        <div className="aspect-square relative overflow-hidden bg-white w-full border-b border-[#1A1A1A]/5">
                          <Image src={charm.image_url} alt={charm.name} fill className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500 mix-blend-multiply" />
                          <div className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center transition-colors border ${isSelected ? 'bg-[#A89060] text-white border-[#A89060]' : 'bg-white/80 text-[#1A1A1A]/30 border-[#1A1A1A]/10 backdrop-blur-sm group-hover:bg-[#A89060] group-hover:text-white group-hover:border-[#A89060]'}`}>
                            {isSelected ? <Check size={12} /> : <Plus size={12} />}
                          </div>
                        </div>
                        <div className="p-4 text-center">
                          <h3 className="font-playfair text-sm mb-1">{charm.name}</h3>
                          <p className="text-[10px] text-[#A89060] uppercase tracking-widest">PKR {charm.price}</p>
                        </div>
                      </div>
                    );
                  })}
                  
                  <div className="col-span-2 mt-8">
                    <button 
                      onClick={() => setStep(3)}
                      className="w-full bg-[#1A1A1A] text-white py-4 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#A89060] transition-colors shadow-lg shadow-black/10"
                    >
                      Review Creation
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col h-full bg-white p-8 border border-[#1A1A1A]/5 shadow-sm"
                >
                  <div className="flex-1 space-y-8 mb-12">
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.15em] text-[#1A1A1A]/50 mb-4 border-b border-[#1A1A1A]/10 pb-2">The Foundation</h3>
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-playfair text-lg">{selectedBase?.name}</span>
                        <span className="text-[#A89060] font-bold">PKR {selectedBase?.price}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs uppercase tracking-[0.15em] text-[#1A1A1A]/50 mb-4 border-b border-[#1A1A1A]/10 pb-2">Selected Charms ({selectedCharms.length})</h3>
                      {selectedCharms.length === 0 ? (
                        <p className="text-sm font-light text-[#1A1A1A]/40 italic">No charms selected.</p>
                      ) : (
                        <ul className="space-y-3">
                          {selectedCharms.map(charm => (
                            <li key={charm.id} className="flex justify-between items-center text-sm">
                              <span className="font-medium">{charm.name}</span>
                              <span className="text-[#A89060]">PKR {charm.price}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-[#1A1A1A]/10 pt-8 mt-auto">
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#1A1A1A]/50">Total Estimate</span>
                      <span className="text-2xl font-playfair text-[#A89060] font-bold">PKR {totalPrice}</span>
                    </div>
                    <button 
                      onClick={() => {
                        if (!selectedBase) return;

                        addItem({
                          id: `studio-${selectedBase.id}-${selectedCharms.map((charm) => charm.id).join("-") || "base"}`,
                          title: `${selectedBase.name}${selectedCharms.length > 0 ? ` + ${selectedCharms.length} charm${selectedCharms.length > 1 ? "s" : ""}` : ""}`,
                          price: totalPrice,
                          category: "Charm Studio",
                          image_urls: [selectedBase.image_url, ...selectedCharms.map((charm) => charm.image_url)],
                        });
                      }}
                      className="w-full bg-[#1A1A1A] text-white py-5 text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#A89060] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-black/10"
                    >
                      Add to Shopping Bag <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
