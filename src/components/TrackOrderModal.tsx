"use client";

import { useState } from "react";
import { Search, X, Package, CheckCircle2, Clock, Truck, ShieldCheck, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";

type OrderItem = {
  id: string;
  product_title: string;
  quantity: number;
  price_at_time: number;
};

type OrderResult = {
  id: string;
  customer_email: string;
  total_amount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  created_at: string;
  order_items?: OrderItem[];
  shipping_address?: {
    full_name?: string;
    city?: string;
    address?: string;
  };
};

const stages = [
  { key: "pending", label: "Pending Dispatch", icon: Clock },
  { key: "processing", label: "Vault Preparation", icon: Package },
  { key: "shipped", label: "In Transit", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle2 },
];

export function TrackOrderModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [order, setOrder] = useState<OrderResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setIsSearching(true);
    setErrorMsg("");
    setOrder(null);

    const supabase = createClient();
    const term = searchTerm.trim();

    // Check if UUID or Email
    let query = supabase.from("orders").select("*, order_items(*)");
    if (term.includes("@")) {
      query = query.eq("customer_email", term.toLowerCase()).order("created_at", { ascending: false }).limit(1);
    } else {
      query = query.eq("id", term);
    }

    const { data, error } = await query;
    setIsSearching(false);

    if (error || !data || data.length === 0) {
      setErrorMsg("No active order found with this Order ID or Email address.");
    } else {
      setOrder(data[0] as OrderResult);
    }
  };

  if (!isOpen) return null;

  const currentStageIndex = order ? stages.findIndex((s) => s.key === order.status) : -1;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-xl bg-white rounded-3xl border border-pink-200 shadow-2xl overflow-hidden relative"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-pink-100 bg-pink-50/50">
            <div className="flex items-center gap-2 text-pink-600 font-extrabold text-xs uppercase tracking-widest">
              <ShieldCheck size={16} /> Live Vault Order Tracking
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white text-slate-500 hover:text-pink-600 hover:bg-pink-100 transition-colors border border-pink-200"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-6">
            {/* Input Form */}
            <form onSubmit={handleTrack} className="mb-6">
              <label className="block text-[10px] uppercase tracking-widest text-slate-500 font-extrabold mb-2">
                Order ID or Customer Email
              </label>
              <div className="flex gap-2">
                <input
                  required
                  type="text"
                  placeholder="e.g. yeezus196@gmail.com or Order UUID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 px-4 py-3 text-xs bg-slate-50 border border-pink-200 rounded-2xl focus:border-pink-500 focus:bg-white outline-none text-slate-900 font-bold"
                />
                <button
                  type="submit"
                  disabled={isSearching}
                  className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-wider transition-colors shrink-0 flex items-center gap-1.5 shadow-md shadow-pink-500/20 disabled:opacity-50"
                >
                  <Search size={14} />
                  {isSearching ? "Locating..." : "Track"}
                </button>
              </div>
              {errorMsg && <p className="mt-2 text-xs text-rose-600 font-bold">{errorMsg}</p>}
            </form>

            {/* Results Display */}
            {order && (
              <div className="space-y-6 animate-in fade-in">
                {/* Header Info */}
                <div className="p-4 rounded-2xl bg-pink-50/60 border border-pink-200 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-pink-600 font-extrabold block">
                      Order Reference
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-900">{order.id.slice(0, 8)}...</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">Total</span>
                    <span className="font-mono text-sm font-extrabold text-pink-600">
                      Rs. {Number(order.total_amount).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* 4-Stage Pipeline */}
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-extrabold text-slate-900 mb-4">
                    Dispatch Progress
                  </h4>
                  <div className="grid grid-cols-4 gap-2">
                    {stages.map((stage, i) => {
                      const Icon = stage.icon;
                      const isComplete = i <= currentStageIndex;
                      const isCurrent = i === currentStageIndex;
                      return (
                        <div
                          key={stage.key}
                          className={`flex flex-col items-center p-3 rounded-2xl text-center border transition-all ${
                            isCurrent
                              ? "bg-pink-600 text-white border-pink-600 shadow-md scale-105"
                              : isComplete
                              ? "bg-emerald-50 text-emerald-700 border-emerald-300 font-bold"
                              : "bg-slate-50 text-slate-400 border-slate-200"
                          }`}
                        >
                          <Icon size={18} className="mb-1.5" />
                          <span className="text-[9px] font-extrabold uppercase leading-tight">{stage.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Order Items */}
                {order.order_items && order.order_items.length > 0 && (
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-extrabold text-slate-900 mb-2">
                      Package Contents
                    </h4>
                    <div className="divide-y divide-pink-100 border border-pink-100 rounded-2xl overflow-hidden">
                      {order.order_items.map((item) => (
                        <div key={item.id} className="p-3 bg-slate-50/50 flex justify-between items-center text-xs">
                          <span className="font-bold text-slate-900">{item.product_title}</span>
                          <span className="font-mono text-slate-600 font-semibold">
                            x{item.quantity} • Rs. {Number(item.price_at_time).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Destination */}
                {order.shipping_address && (
                  <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                    <MapPin size={14} className="text-pink-600 shrink-0" />
                    <span>
                      Shipping to {order.shipping_address.full_name} ({order.shipping_address.city})
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
