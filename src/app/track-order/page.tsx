"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  Search,
  PackageCheck,
  Truck,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

type OrderItem = {
  id: string;
  product_title: string;
  quantity: number;
  price_at_time: number | string;
};

type Order = {
  id: string;
  customer_email: string;
  total_amount: number | string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  shipping_address: {
    firstName?: string;
    lastName?: string;
    address?: string;
    city?: string;
    phone?: string;
  };
  created_at: string;
  order_items?: OrderItem[];
};

const statusSteps: { key: Order["status"]; label: string; icon: any }[] = [
  { key: "pending", label: "Order Placed", icon: Clock },
  { key: "processing", label: "Crafting & Packing", icon: PackageCheck },
  { key: "shipped", label: "On The Way", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle2 },
];

export default function TrackOrderPage() {
  const [orderIdInput, setOrderIdInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<Order | null>(null);
  const supabase = useMemo(() => createClient(), []);

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOrderResult(null);

    try {
      const cleanEmail = emailInput.trim().toLowerCase();
      const cleanOrderId = orderIdInput.trim();

      // Query database for matching order
      let query = supabase.from("orders").select("*, order_items(*)").ilike("customer_email", cleanEmail);

      if (cleanOrderId.length === 36) {
        query = query.eq("id", cleanOrderId);
      } else {
        // Match prefix if short ID provided
        query = query.or(`id.ilike.${cleanOrderId}%`);
      }

      const { data, error: fetchError } = await query.limit(1);

      if (fetchError) throw fetchError;

      if (!data || data.length === 0) {
        setError("No matching order found. Please check your Order ID and Email address.");
      } else {
        setOrderResult(data[0] as Order);
      }
    } catch (err: any) {
      setError("Could not retrieve tracking details. Please verify your order information.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FAFAFA] pt-32 pb-32 text-[#1A1A1A]">
      <div className="max-w-screen-md mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[#A89060] bg-white px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold mb-4 shadow-sm border border-[#1A1A1A]/10">
            <Sparkles size={14} /> Live Shipping Intelligence
          </div>
          <h1 className="font-playfair text-4xl text-[#1A1A1A] mb-3">Track Your Order</h1>
          <p className="text-[#1A1A1A]/50 text-sm font-light max-w-sm mx-auto">
            Enter your Order ID and Email address to check real-time crafting and delivery status.
          </p>
        </div>

        {/* Tracking Form */}
        <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-[#1A1A1A]/10 mb-12">
          <form onSubmit={handleTrackOrder} className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/80 font-bold mb-2">
                Order ID / Number
              </label>
              <input
                type="text"
                required
                value={orderIdInput}
                onChange={(e) => setOrderIdInput(e.target.value)}
                placeholder="e.g. A1B2C3D4 or full UUID"
                className="w-full border-b border-[#1A1A1A]/10 pb-3 pt-1 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] transition-colors bg-transparent placeholder:text-[#1A1A1A]/30"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/80 font-bold mb-2">
                Customer Email Address
              </label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="email@example.com"
                className="w-full border-b border-[#1A1A1A]/10 pb-3 pt-1 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] transition-colors bg-transparent placeholder:text-[#1A1A1A]/30"
              />
            </div>

            {error && (
              <div className="text-xs p-4 rounded-2xl bg-red-50 text-red-500 border border-red-100">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1A1A1A] text-white py-4 tracking-[0.2em] text-xs uppercase font-bold rounded-full hover:bg-[#A89060] transition-colors shadow-lg shadow-black/10 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Search size={14} /> {loading ? "Searching Dispatch Records..." : "Locate Order"}
            </button>
          </form>
        </div>

        {/* Order Tracking Result Visualizer */}
        {orderResult && (
          <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-[#A89060]/30 relative overflow-hidden animate-fadeIn">
            <div className="flex justify-between items-start border-b border-[#1A1A1A]/10 pb-6 mb-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A89060] font-bold">
                  Order #{orderResult.id.slice(0, 8).toUpperCase()}
                </p>
                <p className="text-xs text-[#1A1A1A]/50 mt-1 font-light">
                  Customer: {orderResult.customer_email}
                </p>
              </div>

              <span
                className={`px-4 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold border ${
                  orderResult.status === "delivered"
                    ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                    : orderResult.status === "cancelled"
                    ? "bg-red-50 text-red-600 border-red-200"
                    : "bg-amber-50 text-amber-600 border-amber-200"
                }`}
              >
                {orderResult.status}
              </span>
            </div>

            {/* Timeline */}
            {orderResult.status !== "cancelled" ? (
              <div className="py-6 border-b border-[#1A1A1A]/10 mb-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {statusSteps.map((step, idx) => {
                    const currentIdx = statusSteps.findIndex((s) => s.key === orderResult.status);
                    const Icon = step.icon;
                    const isDone = currentIdx >= idx;

                    return (
                      <div key={step.key} className="flex flex-col items-center text-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
                            isDone ? "bg-[#A89060] text-white" : "bg-[#FAFAFA] text-[#1A1A1A]/20 border border-[#1A1A1A]/10"
                          }`}
                        >
                          <Icon size={18} />
                        </div>
                        <span className={`text-[10px] uppercase tracking-widest ${isDone ? "text-[#1A1A1A] font-bold" : "text-[#1A1A1A]/30"}`}>
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="py-4 border-b border-[#1A1A1A]/10 mb-6 text-red-500 text-xs flex items-center gap-2">
                <XCircle size={16} /> This order was cancelled.
              </div>
            )}

            {/* Summary */}
            <div className="space-y-3 mb-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/50 font-bold">Order Items</p>
              {orderResult.order_items?.map((item) => (
                <div key={item.id} className="flex justify-between text-xs bg-[#FAFAFA] p-3 rounded-xl border border-[#1A1A1A]/5">
                  <span className="text-[#1A1A1A] font-medium">{item.product_title} × {item.quantity}</span>
                  <span className="text-[#A89060] font-bold">PKR {(Number(item.price_at_time) * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-[#1A1A1A]/10 text-sm">
              <span className="text-[#1A1A1A]/50 text-xs uppercase tracking-widest font-bold">Total Amount</span>
              <span className="font-playfair text-lg text-[#A89060] font-bold">
                PKR {Number(orderResult.total_amount).toLocaleString()}
              </span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
