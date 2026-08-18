"use client";

import { useCart } from "@/context/CartContext";
import { useMemo, useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Image from "next/image";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default function CheckoutPage() {
  const { cart, clearCart, cartTotal } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [createAccount, setCreateAccount] = useState(false);
  const [accountPassword, setAccountPassword] = useState("");
  const [currentUser, setCurrentUser] = useState<any>(null);
  
  // Promo State
  const [promoCode, setPromoCode] = useState("");
  const [promoError, setPromoError] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  const applyPromo = async () => {
    setPromoError("");
    if (!promoCode.trim()) return;
    const { data, error } = await supabase.from("promo_codes").select("*").eq("code", promoCode.trim().toUpperCase()).single();
    
    if (data && data.is_active) {
      if (data.discount_type === 'percentage') {
        setDiscountPercent(data.discount_value);
      } else {
        // Handle fixed discount if needed, but for now we only support percent visually in this state
        // This is a naive translation if the storefront expects percentage
        setDiscountPercent(data.discount_value); 
      }
    } else {
      setPromoError("Invalid or expired promo code");
      setDiscountPercent(0);
    }
  };

  const discountAmount = Math.floor(cartTotal * (discountPercent / 100));
  const finalTotal = cartTotal - discountAmount;

  // Form State
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    phone: "",
  });

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setCurrentUser(user);
        setFormData((prev) => ({
          ...prev,
          email: user.email || prev.email,
          firstName: user.user_metadata?.full_name?.split(" ")[0] || prev.firstName,
          lastName: user.user_metadata?.full_name?.split(" ").slice(1).join(" ") || prev.lastName,
        }));
      }
    });
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);
    setFormError(null);

    try {
      let userId: string | null = currentUser?.id || null;

      // Handle account creation if requested and not currently logged in
      if (!userId && createAccount && accountPassword) {
        const { data: signUpData, error: signUpErr } = await supabase.auth.signUp({
          email: formData.email.trim(),
          password: accountPassword,
          options: {
            data: {
              full_name: `${formData.firstName} ${formData.lastName}`.trim(),
            },
          },
        });

        if (!signUpErr && signUpData.user) {
          userId = signUpData.user.id;
        }
      }

      const { data: orderId, error } = await supabase.rpc("create_cod_order", {
        customer_email_input: formData.email.trim(),
        shipping_address_input: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          city: formData.city,
          phone: formData.phone,
          method: "Cash On Delivery",
        },
        items_input: cart.map((item) => ({
          product_id: uuidPattern.test(item.id) ? item.id : null,
          title: item.title,
          quantity: item.cartQuantity,
          price: Number(item.price),
        })),
        user_id_input: userId,
      });

      if (error) throw error;
      if (!orderId) throw new Error("Order was not created.");

      clearCart();
      router.push(`/checkout/success?order_id=${orderId}`);
    } catch (err: any) {
      console.error("Failed to place order:", err);
      setFormError(err.message || "We could not place the order. Please check your details and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="w-full min-h-screen bg-[#FAFAFA] pt-32 pb-32 text-[#1A1A1A]">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16">
        
        {/* Checkout Form */}
        <div className="lg:w-3/5">
          <h1 className="font-playfair text-3xl text-[#A89060] mb-8 font-bold">Secure Checkout</h1>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact Info */}
            <div className="bg-white/80 backdrop-blur-3xl p-8 border border-[#1A1A1A]/10 shadow-sm">
              <h2 className="text-[#A89060] text-xs uppercase tracking-[0.2em] mb-6 font-bold">Contact Information</h2>
              <input 
                type="email" 
                name="email"
                required
                placeholder="Email Address" 
                value={formData.email}
                onChange={handleInputChange}
                className="w-full border-b border-[#1A1A1A]/10 pb-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] transition-colors bg-transparent placeholder:text-[#1A1A1A]/30"
              />

              {!currentUser && (
                <div className="mt-6 pt-4 border-t border-[#1A1A1A]/10">
                  <label className="flex items-center gap-3 cursor-pointer text-xs text-[#1A1A1A]/80">
                    <input
                      type="checkbox"
                      checked={createAccount}
                      onChange={(e) => setCreateAccount(e.target.checked)}
                      className="rounded border-[#1A1A1A]/10 text-[#A89060] focus:ring-[#A89060] bg-white"
                    />
                    <span className="font-medium hover:text-[#1A1A1A] transition-colors">Create a Luxe Insider account to track this order live</span>
                  </label>

                  {createAccount && (
                    <div className="mt-4">
                      <input
                        type="password"
                        required={createAccount}
                        minLength={6}
                        placeholder="Create Password (min 6 chars)"
                        value={accountPassword}
                        onChange={(e) => setAccountPassword(e.target.value)}
                        className="w-full border-b border-[#1A1A1A]/10 pb-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] transition-colors bg-transparent placeholder:text-[#1A1A1A]/30"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Shipping Info */}
            <div className="bg-white/80 backdrop-blur-3xl p-8 border border-[#1A1A1A]/10 shadow-sm">
              <h2 className="text-[#A89060] text-xs uppercase tracking-[0.2em] mb-6 font-bold">Shipping Details</h2>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <input 
                  type="text" 
                  name="firstName"
                  required
                  placeholder="First Name" 
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full border-b border-[#1A1A1A]/10 pb-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] transition-colors bg-transparent placeholder:text-[#1A1A1A]/30"
                />
                <input 
                  type="text" 
                  name="lastName"
                  required
                  placeholder="Last Name" 
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full border-b border-[#1A1A1A]/10 pb-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] transition-colors bg-transparent placeholder:text-[#1A1A1A]/30"
                />
              </div>
              <input 
                type="text" 
                name="address"
                required
                placeholder="Complete Address" 
                value={formData.address}
                onChange={handleInputChange}
                className="w-full border-b border-[#1A1A1A]/10 pb-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] transition-colors bg-transparent mb-6 placeholder:text-[#1A1A1A]/30"
              />
              <div className="grid grid-cols-2 gap-6">
                <input 
                  type="text" 
                  name="city"
                  required
                  placeholder="City" 
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full border-b border-[#1A1A1A]/10 pb-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] transition-colors bg-transparent placeholder:text-[#1A1A1A]/30"
                />
                <input 
                  type="tel" 
                  name="phone"
                  required
                  placeholder="Phone Number" 
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full border-b border-[#1A1A1A]/10 pb-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] transition-colors bg-transparent placeholder:text-[#1A1A1A]/30"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white/80 backdrop-blur-3xl p-8 border border-[#1A1A1A]/10 relative overflow-hidden group hover:border-[#A89060] transition-colors shadow-sm cursor-pointer">
              <div className="absolute top-0 right-0 bg-[#A89060] text-white text-[10px] uppercase tracking-widest px-4 py-1 font-bold">
                Standard
              </div>
              <h2 className="text-[#A89060] text-xs uppercase tracking-[0.2em] mb-2 font-bold">Payment Method</h2>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-4 h-4 rounded-full border-[5px] border-[#A89060]" />
                <span className="text-[#1A1A1A] font-playfair text-lg">Cash On Delivery (COD)</span>
              </div>
              <p className="text-[#1A1A1A]/50 text-sm font-light mt-2 ml-7">
                Pay in cash when your order is delivered to your doorstep.
              </p>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting || cart.length === 0}
              className="w-full bg-[#1A1A1A] text-white py-5 tracking-[0.2em] text-xs uppercase font-bold hover:bg-[#A89060] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-black/10"
            >
              {isSubmitting ? "Placing Order..." : "Confirm Order"}
            </button>

            {formError && (
              <p className="text-sm text-[#ef4444] bg-[#ef4444]/10 border border-[#ef4444]/30 px-4 py-3">
                {formError}
              </p>
            )}
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:w-2/5">
          <div className="bg-white/80 backdrop-blur-3xl p-8 sticky top-32 border border-[#1A1A1A]/10 shadow-sm">
            <h2 className="text-[#A89060] text-xs uppercase tracking-[0.2em] mb-6 font-bold">Order Summary</h2>
            
            <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-24 bg-white overflow-hidden relative flex-shrink-0 border border-[#1A1A1A]/5">
                    {item.image_urls?.[0] ? (
                      <Image 
                        src={item.image_urls[0]} 
                        alt={item.title} 
                        fill 
                        className="object-cover mix-blend-multiply opacity-90"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#1A1A1A]/5" />
                    )}
                  </div>
                  <div className="flex flex-col justify-center flex-1">
                    <h3 className="font-playfair text-[#1A1A1A] text-sm mb-1">{item.title}</h3>
                    <p className="text-[#1A1A1A]/50 text-xs mb-2 tracking-widest uppercase">{item.category}</p>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#1A1A1A]/80">Qty: {item.cartQuantity}</span>
                      <span className="text-[#A89060] font-bold">PKR {(item.price * item.cartQuantity).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
              {cart.length === 0 && (
                <p className="text-[#1A1A1A]/50 text-sm italic">Your bag is empty.</p>
              )}
            </div>

            <div className="border-t border-[#1A1A1A]/10 pt-6 space-y-4 text-sm font-light text-[#1A1A1A]/50">
              {/* Promo Code Input */}
              <div className="flex items-center gap-2 mb-6">
                <input
                  type="text"
                  placeholder="Promo Code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 border-b border-[#1A1A1A]/10 pb-2 pt-1 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#A89060] bg-transparent uppercase"
                />
                <button
                  onClick={applyPromo}
                  type="button"
                  className="text-xs uppercase tracking-widest font-bold text-[#A89060] hover:text-[#1A1A1A] transition-colors pb-2"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-red-500 text-xs">{promoError}</p>}

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>PKR {cartTotal.toLocaleString()}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-[#A89060]">
                  <span>Discount ({discountPercent}%)</span>
                  <span>- PKR {discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-[#A89060] font-bold">Free</span>
              </div>
              <div className="flex justify-between text-[#1A1A1A] font-medium text-lg pt-4 border-t border-[#1A1A1A]/10">
                <span className="font-playfair text-[#A89060] font-bold">Total</span>
                <span className="font-playfair text-[#A89060] font-bold">PKR {finalTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
