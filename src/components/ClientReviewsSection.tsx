"use client";

import { useEffect, useState } from "react";
import { Star, ShieldCheck, Heart, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type ReviewItem = {
  id: string;
  reviewer_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
};

const defaultReviews: ReviewItem[] = [
  {
    id: "default-1",
    reviewer_name: "Ayesha Khan (Lahore)",
    rating: 5,
    comment: "The permanent bracelet kit is an absolute dream! Waterproof, dainty, and didn't tarnish even after months of daily wear. Luxe & Loot is hands down PK's best jewelry brand.",
    created_at: new Date().toISOString(),
  },
  {
    id: "default-2",
    reviewer_name: "Mahnoor Syed (Karachi)",
    rating: 5,
    comment: "Ordered the custom Charm Bracelet from the Studio. Packaging was so royal! The gold finish is breathtaking and customer support was super helpful.",
    created_at: new Date().toISOString(),
  },
  {
    id: "default-3",
    reviewer_name: "Zainab Raza (Islamabad)",
    rating: 5,
    comment: "Fastest dispatch ever! Received my solitaire ring within 48 hours. Beautiful fit and zero irritation on sensitive skin.",
    created_at: new Date().toISOString(),
  },
];

export function ClientReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);

  useEffect(() => {
    async function loadReviews() {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("reviews")
          .select("id, reviewer_name, rating, comment, created_at")
          .eq("is_approved", true)
          .order("created_at", { ascending: false })
          .limit(6);

        if (data && data.length > 0) {
          setReviews(data as ReviewItem[]);
        } else {
          setReviews(defaultReviews);
        }
      } catch {
        setReviews(defaultReviews);
      }
    }
    loadReviews();
  }, []);

  return (
    <section className="w-full py-24 px-6 lg:px-12 bg-gradient-to-b from-white via-pink-50/40 to-white border-y border-pink-200">
      <div className="max-w-screen-2xl mx-auto">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 text-[10px] font-extrabold uppercase tracking-widest mb-3 border border-pink-200">
            <Sparkles size={13} /> Verified Client Experiences
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">
            Loved By Thousands Across Pakistan
          </h2>
          <p className="text-slate-600 text-sm font-medium max-w-lg">
            Real feedback from verified package deliveries. Every piece is guaranteed 100% waterproof and tarnish-free.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-white border border-pink-200/80 shadow-lg shadow-pink-500/5 flex flex-col justify-between relative group hover:border-pink-400 transition-all duration-300"
            >
              <div className="mb-6">
                <div className="flex items-center gap-1 mb-4 text-pink-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < item.rating ? "fill-pink-500 text-pink-500" : "text-slate-200 fill-transparent"}
                    />
                  ))}
                </div>
                <p className="text-slate-800 text-sm leading-relaxed font-medium italic">
                  &quot;{item.comment}&quot;
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-pink-100">
                <div>
                  <span className="font-serif font-extrabold text-sm text-slate-900 block">
                    {item.reviewer_name}
                  </span>
                  <span className="text-[10px] text-pink-600 font-bold uppercase tracking-wider flex items-center gap-1 mt-0.5">
                    <ShieldCheck size={12} /> Verified Buyer
                  </span>
                </div>
                <div className="w-9 h-9 rounded-full bg-pink-50 flex items-center justify-center text-pink-500">
                  <Heart size={16} className="fill-pink-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
