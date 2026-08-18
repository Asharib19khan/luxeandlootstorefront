"use client";

import { useState, useEffect, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Review = {
  id: string;
  reviewer_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
};

export default function ProductReviews({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [canReview, setCanReview] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Form State
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewerName, setReviewName] = useState("");

  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    async function fetchReviewsAndAuth() {
      // 1. Fetch approved reviews
      const { data: approvedReviews } = await supabase
        .from("reviews")
        .select("*")
        .eq("product_id", productId)
        .eq("is_approved", true)
        .order("created_at", { ascending: false });
      
      if (approvedReviews) setReviews(approvedReviews);

      // 2. Check auth & delivery status
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user?.email) return;

      const userEmail = session.user.email;
      setReviewName(session.user.user_metadata?.name || userEmail.split('@')[0]);

      // Check if user has a delivered order for this product
      // We need to join orders and order_items
      // In Supabase client, we can do this via an inner join:
      const { data: orderItems } = await supabase
        .from("order_items")
        .select(`
          id,
          orders!inner(customer_email, status)
        `)
        .eq("product_id", productId)
        .eq("orders.customer_email", userEmail)
        .eq("orders.status", "delivered");

      if (orderItems && orderItems.length > 0) {
        // Also check if they already reviewed it
        const { data: existingReview } = await supabase
          .from("reviews")
          .select("id")
          .eq("product_id", productId)
          .eq("reviewer_email", userEmail)
          .single();
        
        if (!existingReview) {
          setCanReview(true);
        }
      }
    }

    fetchReviewsAndAuth();
  }, [productId, supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user?.email) return;

    const { error } = await supabase.from("reviews").insert({
      product_id: productId,
      reviewer_name: reviewerName,
      reviewer_email: session.user.email,
      rating,
      comment: comment || null,
      is_approved: false // Pending admin approval
    });

    setIsSubmitting(false);
    if (!error) {
      setSubmitSuccess(true);
      setCanReview(false);
      setIsFormOpen(false);
    }
  };

  return (
    <div className="border-b border-[#1A1A1A]/10">
      <button 
        onClick={() => setIsFormOpen(!isFormOpen)} 
        className="w-full py-6 flex justify-between items-center text-xs uppercase tracking-[0.15em] font-medium text-[#1A1A1A]/80 hover:text-[#1A1A1A] transition-colors"
      >
        Client Experiences & Reviews
        <span className="text-lg font-light text-[#A89060]">{isFormOpen ? "-" : "+"}</span>
      </button>
      <AnimatePresence>
        {isFormOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pb-6">
              
              {/* Existing Reviews */}
              {reviews.length > 0 ? (
                <div className="space-y-6 mb-8">
                  {reviews.map((r) => (
                    <div key={r.id} className="border-b border-[#1A1A1A]/5 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center gap-1 mb-2 text-[#A89060]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={12} className={i < r.rating ? "fill-[#A89060]" : "text-[#1A1A1A]/20 fill-transparent"} />
                        ))}
                      </div>
                      {r.comment && <p className="text-sm text-[#1A1A1A]/80 font-light mb-2 leading-relaxed">"{r.comment}"</p>}
                      <div className="text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 flex items-center gap-2">
                        <span className="font-bold text-[#1A1A1A]">{r.reviewer_name}</span>
                        <span>•</span>
                        <span>{new Date(r.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-[#1A1A1A]/50 font-light mb-8 italic">
                  Be the first to share your experience with this masterpiece.
                </div>
              )}

              {/* Review Submission Form Gated */}
              {submitSuccess && (
                <div className="p-4 bg-[#A89060]/10 border border-[#A89060]/30 rounded-xl text-[#8E7649] text-xs text-center font-bold">
                  Thank you. Your review has been submitted for moderation.
                </div>
              )}

              {canReview && !submitSuccess && (
                <div className="mt-8 pt-8 border-t border-[#1A1A1A]/10">
                  <h4 className="text-sm font-playfair font-bold text-[#A89060] mb-4">Share Your Experience</h4>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 mb-2">Rating</label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="p-1 focus:outline-none"
                          >
                            <Star 
                              size={20} 
                              className={`transition-colors ${star <= rating ? "fill-[#A89060] text-[#A89060]" : "text-[#1A1A1A]/20 fill-transparent hover:text-[#A89060]"}`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 mb-2">Public Name</label>
                      <input
                        required
                        type="text"
                        value={reviewerName}
                        onChange={(e) => setReviewName(e.target.value)}
                        className="w-full p-3 text-sm bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] focus:border-[#A89060] outline-none"
                        placeholder="How should we address you?"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 mb-2">Comments (Optional)</label>
                      <textarea
                        rows={4}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full p-3 text-sm bg-white border border-[#1A1A1A]/10 text-[#1A1A1A] focus:border-[#A89060] outline-none resize-none"
                        placeholder="Tell us about the craftsmanship and your experience..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-[#A89060] hover:bg-[#1A1A1A] text-white text-xs uppercase tracking-[0.2em] font-bold transition-colors disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Review"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
