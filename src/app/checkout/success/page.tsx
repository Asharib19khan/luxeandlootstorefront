"use client";

import Link from "next/link";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");

  return (
    <div className="w-full min-h-[80vh] flex items-center justify-center bg-[#faf9f6] p-6">
      <div className="bg-white max-w-lg w-full rounded-[2.5rem] p-12 text-center shadow-lg shadow-[#ffe4e1]/50 border border-[#ffe4e1] relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#fff0f5] rounded-full mix-blend-multiply filter blur-3xl opacity-70" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#ffc0cb] rounded-full mix-blend-multiply filter blur-3xl opacity-50" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-[#fff5f8] rounded-full flex items-center justify-center mb-8 text-[#e890a6]">
            <CheckCircle2 size={40} strokeWidth={1.5} />
          </div>
          
          <h1 className="font-serif text-3xl md:text-4xl text-[#4a3f35] mb-4 leading-tight">
            Thank you for <br/> your order!
          </h1>
          
          <p className="text-[#8b7355] text-sm font-light mb-8 max-w-xs leading-relaxed">
            Your adorable jewelry is being packed with love and will be shipped to you shortly.
          </p>
          
          {orderId && (
            <div className="bg-[#faf9f6] px-6 py-4 rounded-xl border border-[#ffe4e1] mb-10 w-full">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#e890a6] font-medium mb-1">Order Number</p>
              <p className="font-serif text-[#4a3f35] text-sm tracking-wider">{orderId.split('-')[0].toUpperCase()}</p>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <Link 
              href="/shop" 
              className="flex-1 bg-[#4a3f35] text-white py-4 tracking-[0.2em] text-[10px] uppercase font-medium rounded-full hover:bg-[#3d332b] transition-colors flex justify-center items-center gap-2 shadow-md shadow-[#4a3f35]/10"
            >
              <ShoppingBag size={14} /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="w-full min-h-[80vh] flex items-center justify-center bg-[#faf9f6] p-6" />}> 
      <SuccessContent />
    </Suspense>
  );
}
