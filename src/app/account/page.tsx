"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  PackageCheck,
  Truck,
  Clock,
  CheckCircle2,
  XCircle,
  LogOut,
  ShoppingBag,
  Sparkles,
  ChevronRight,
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
    method?: string;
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

export default function CustomerAccountDashboard() {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function loadUserData() {
      setLoading(true);
      const { data: { user: currentUser } } = await supabase.auth.getUser();

      if (!currentUser) {
        router.push("/account/login");
        return;
      }

      setUser(currentUser);

      // Fetch customer orders matching user_id or email
      const { data: userOrders } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .or(`user_id.eq.${currentUser.id},customer_email.eq.${currentUser.email}`)
        .order("created_at", { ascending: false });

      if (userOrders) {
        setOrders(userOrders as Order[]);
      }
      setLoading(false);
    }

    loadUserData();
  }, [supabase, router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/account/login");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col items-center justify-center bg-[#FAFAFA] text-[#1A1A1A]">
        <div className="w-8 h-8 border-2 border-[#A89060] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs uppercase tracking-[0.2em] text-[#1A1A1A]/50">Opening Your Vault...</p>
      </div>
    );
  }

  const fullName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Valued Client";

  return (
    <div className="w-full min-h-screen bg-[#FAFAFA] pt-32 pb-32 text-[#1A1A1A]">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        {/* Account Header */}
        <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] p-8 lg:p-12 shadow-sm border border-[#1A1A1A]/10 mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#A89060]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 text-[#A89060] bg-white px-4 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold mb-3 border border-[#1A1A1A]/10">
              <Sparkles size={12} /> Luxe VIP Client
            </div>
            <h1 className="font-playfair text-3xl md:text-4xl text-[#1A1A1A]">
              Hello, <span className="italic text-[#A89060]">{fullName}</span>
            </h1>
            <p className="text-[#1A1A1A]/50 text-sm font-light mt-1">{user?.email}</p>
          </div>

          <div className="flex gap-4 relative z-10">
            <Link
              href="/track-order"
              className="bg-[#FAFAFA] text-[#A89060] hover:bg-[#A89060] hover:text-white transition-colors px-6 py-3 rounded-full text-xs uppercase tracking-widest font-bold flex items-center gap-2 border border-[#A89060]/30 hover:border-transparent"
            >
              Track Specific Order
            </Link>
            <button
              onClick={handleSignOut}
              className="bg-[#1A1A1A] text-white hover:bg-[#A89060] transition-colors px-6 py-3 rounded-full text-xs uppercase tracking-widest font-bold flex items-center gap-2 shadow-md shadow-black/10"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>

        {/* Order History Section */}
        <div className="space-y-8">
          <div className="flex justify-between items-center border-b border-[#1A1A1A]/10 pb-4">
            <h2 className="font-playfair text-2xl text-[#A89060] font-bold">Your Orders ({orders.length})</h2>
            <Link href="/shop" className="text-xs uppercase tracking-widest text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:underline flex items-center gap-1 transition-colors">
              Shop New Creations <ChevronRight size={14} />
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="bg-white/80 backdrop-blur-3xl rounded-[2rem] p-16 text-center border border-[#1A1A1A]/10 shadow-sm">
              <div className="w-16 h-16 bg-[#FAFAFA] border border-[#1A1A1A]/10 rounded-full flex items-center justify-center mx-auto mb-4 text-[#A89060]">
                <ShoppingBag size={28} />
              </div>
              <h3 className="font-playfair text-xl text-[#1A1A1A] mb-2 font-bold">No orders placed yet</h3>
              <p className="text-[#1A1A1A]/50 text-sm font-light mb-8 max-w-sm mx-auto">
                Explore our collection of tarnish-free jewelry and custom charm creations.
              </p>
              <Link
                href="/shop"
                className="inline-flex bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#A89060] transition-colors shadow-lg shadow-black/10"
              >
                Browse The Collection
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              {orders.map((order) => {
                const currentStepIdx = statusSteps.findIndex((s) => s.key === order.status);
                const isCancelled = order.status === "cancelled";

                return (
                  <div
                    key={order.id}
                    className="bg-white/80 backdrop-blur-3xl rounded-[2rem] border border-[#1A1A1A]/10 p-8 shadow-sm hover:border-[#A89060]/50 transition-colors"
                  >
                    {/* Top Order Metadata */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[#1A1A1A]/10">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#A89060] font-bold">
                          Order #{order.id.slice(0, 8).toUpperCase()}
                        </p>
                        <p className="text-xs text-[#1A1A1A]/50 mt-1 font-light">
                          Placed on {new Date(order.created_at).toLocaleDateString("en-PK", { dateStyle: "medium" })}
                        </p>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-xs uppercase tracking-widest text-[#1A1A1A]/50 font-bold">Total Amount</p>
                          <p className="font-playfair text-lg text-[#A89060] font-bold">
                            PKR {Number(order.total_amount).toLocaleString()}
                          </p>
                        </div>
                        <span
                          className={`px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-bold border ${
                            order.status === "delivered"
                              ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                              : order.status === "cancelled"
                              ? "bg-red-50 text-red-600 border-red-200"
                              : "bg-amber-50 text-amber-600 border-amber-200"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>

                    {/* Live Order Timeline Visualizer */}
                    {!isCancelled ? (
                      <div className="py-8 border-b border-[#1A1A1A]/10">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/50 font-bold mb-6">
                          Live Shipping Tracker
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative">
                          {statusSteps.map((step, idx) => {
                            const Icon = step.icon;
                            const isDone = currentStepIdx >= idx;
                            const isCurrent = currentStepIdx === idx;

                            return (
                              <div key={step.key} className="flex flex-col items-center text-center relative z-10">
                                <div
                                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all ${
                                    isDone
                                      ? "bg-[#A89060] text-white shadow-[0_0_15px_rgba(168,144,96,0.3)]"
                                      : "bg-[#FAFAFA] text-[#1A1A1A]/20 border border-[#1A1A1A]/10"
                                  } ${isCurrent ? "ring-2 ring-white ring-offset-2 ring-offset-[#FAFAFA]" : ""}`}
                                >
                                  <Icon size={20} />
                                </div>
                                <span
                                  className={`text-xs uppercase tracking-widest ${
                                    isDone ? "text-[#1A1A1A] font-bold" : "text-[#1A1A1A]/30"
                                  }`}
                                >
                                  {step.label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="py-6 border-b border-[#1A1A1A]/10 flex items-center gap-3 text-red-500 text-sm">
                        <XCircle size={18} />
                        <span>This order was cancelled. If you have questions, please contact our support team.</span>
                      </div>
                    )}

                    {/* Order Line Items */}
                    <div className="pt-6">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/50 font-bold mb-4">
                        Items Purchased
                      </p>
                      <div className="space-y-3">
                        {order.order_items?.map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between items-center bg-[#FAFAFA] p-4 rounded-xl border border-[#1A1A1A]/5"
                          >
                            <div>
                              <p className="font-playfair text-[#1A1A1A] text-sm font-bold">{item.product_title}</p>
                              <p className="text-xs text-[#1A1A1A]/50 font-light">Quantity: {item.quantity}</p>
                            </div>
                            <p className="text-sm font-bold text-[#A89060]">
                              PKR {(Number(item.price_at_time) * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
