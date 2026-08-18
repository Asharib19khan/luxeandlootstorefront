"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Sparkles, ArrowRight, User, Mail, KeyRound } from "lucide-react";

export default function CustomerRegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
        },
      });

      if (signUpError) throw signUpError;

      if (data.user) {
        await supabase.from("customers").upsert(
          {
            auth_user_id: data.user.id,
            full_name: fullName.trim(),
            email: email.trim(),
            created_at: new Date().toISOString(),
          },
          { onConflict: "email" }
        );
      }

      if (data.session) {
        router.push("/account");
        router.refresh();
      } else {
        setError("Account created! Please check your email inbox or sign in.");
      }
    } catch (err: any) {
      setError(err.message || "Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#faf9f6] flex items-center justify-center p-6 pt-12 pb-24">
      <div className="bg-white max-w-md w-full rounded-[2.5rem] p-10 shadow-xl shadow-[#ffe4e1]/40 border border-[#ffe4e1] relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#fff0f5] rounded-full filter blur-2xl opacity-70" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#ffe4e1] rounded-full filter blur-2xl opacity-40" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 text-[#e890a6] bg-[#fff5f8] px-4 py-1 rounded-full text-[10px] uppercase tracking-widest font-medium mb-6">
            <Sparkles size={12} /> Become a Luxe Insider
          </div>

          <h1 className="font-serif text-3xl text-[#4a3f35] mb-2 leading-tight">Create Account</h1>
          <p className="text-[#8b7355] text-sm font-light mb-8">
            Enjoy personal order tracking, early access drop notifications, and saved wishlist items.
          </p>

          <form onSubmit={handleRegister} className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#4a3f35] font-medium mb-2">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Sophia Al-Sayed"
                  className="w-full border-b border-[#ffe4e1] pb-3 pt-1 text-sm text-[#4a3f35] focus:outline-none focus:border-[#e890a6] transition-colors bg-transparent placeholder:text-[#8b7355]/40 pr-8"
                />
                <User size={16} className="absolute right-1 top-2 text-[#8b7355]/40" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#4a3f35] font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sophia@example.com"
                  className="w-full border-b border-[#ffe4e1] pb-3 pt-1 text-sm text-[#4a3f35] focus:outline-none focus:border-[#e890a6] transition-colors bg-transparent placeholder:text-[#8b7355]/40 pr-8"
                />
                <Mail size={16} className="absolute right-1 top-2 text-[#8b7355]/40" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#4a3f35] font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border-b border-[#ffe4e1] pb-3 pt-1 text-sm text-[#4a3f35] focus:outline-none focus:border-[#e890a6] transition-colors bg-transparent placeholder:text-[#8b7355]/40 pr-8"
                />
                <KeyRound size={16} className="absolute right-1 top-2 text-[#8b7355]/40" />
              </div>
            </div>

            {error && (
              <div className="text-xs p-4 rounded-2xl border bg-amber-50 text-amber-800 border-amber-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4a3f35] text-white py-4 tracking-[0.2em] text-xs uppercase font-medium rounded-full hover:bg-[#e890a6] transition-colors shadow-lg shadow-[#4a3f35]/10 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Register Account"}
              <ArrowRight size={14} />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#ffe4e1] text-center">
            <p className="text-xs text-[#8b7355] font-light">
              Already have an account?{" "}
              <Link href="/account/login" className="text-[#4a3f35] font-medium underline hover:text-[#e890a6] transition-colors">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
