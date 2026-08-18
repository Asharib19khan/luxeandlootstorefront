"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Sparkles, ArrowRight, ShieldCheck, Mail, KeyRound } from "lucide-react";

export default function CustomerLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isMagicLink, setIsMagicLink] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "error" | "success" } | null>(null);
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (isMagicLink) {
        const { error } = await supabase.auth.signInWithOtp({
          email: email.trim(),
          options: {
            emailRedirectTo: `${window.location.origin}/account`,
          },
        });
        if (error) throw error;
        setMessage({ text: "Magic login link sent to your email! Check your inbox.", type: "success" });
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password,
        });
        if (error) throw error;
        router.push("/account");
        router.refresh();
      }
    } catch (err: any) {
      setMessage({ text: err.message || "Failed to sign in. Please check your credentials.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#faf9f6] flex items-center justify-center p-6 pt-12 pb-24">
      <div className="bg-white max-w-md w-full rounded-[2.5rem] p-10 shadow-xl shadow-[#ffe4e1]/40 border border-[#ffe4e1] relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#fff0f5] rounded-full filter blur-2xl opacity-70" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#ffe4e1] rounded-full filter blur-2xl opacity-40" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 text-[#e890a6] bg-[#fff5f8] px-4 py-1 rounded-full text-[10px] uppercase tracking-widest font-medium mb-6">
            <Sparkles size={12} /> Luxe Account Portal
          </div>

          <h1 className="font-serif text-3xl text-[#4a3f35] mb-2 leading-tight">Welcome Back</h1>
          <p className="text-[#8b7355] text-sm font-light mb-8">
            Access your order history, live status updates, and saved jewelry preferences.
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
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
                  placeholder="your@email.com"
                  className="w-full border-b border-[#ffe4e1] pb-3 pt-1 text-sm text-[#4a3f35] focus:outline-none focus:border-[#e890a6] transition-colors bg-transparent placeholder:text-[#8b7355]/40 pr-8"
                />
                <Mail size={16} className="absolute right-1 top-2 text-[#8b7355]/40" />
              </div>
            </div>

            {!isMagicLink && (
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#4a3f35] font-medium">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    required={!isMagicLink}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border-b border-[#ffe4e1] pb-3 pt-1 text-sm text-[#4a3f35] focus:outline-none focus:border-[#e890a6] transition-colors bg-transparent placeholder:text-[#8b7355]/40 pr-8"
                  />
                  <KeyRound size={16} className="absolute right-1 top-2 text-[#8b7355]/40" />
                </div>
              </div>
            )}

            {message && (
              <div
                className={`text-xs p-4 rounded-2xl border ${
                  message.type === "error"
                    ? "bg-rose-50 text-rose-700 border-rose-100"
                    : "bg-emerald-50 text-emerald-700 border-emerald-100"
                }`}
              >
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4a3f35] text-white py-4 tracking-[0.2em] text-xs uppercase font-medium rounded-full hover:bg-[#e890a6] transition-colors shadow-lg shadow-[#4a3f35]/10 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? "Signing in..." : isMagicLink ? "Send Magic Link" : "Sign In"}
              <ArrowRight size={14} />
            </button>

            <div className="flex justify-between items-center text-xs text-[#8b7355] pt-2">
              <button
                type="button"
                onClick={() => setIsMagicLink(!isMagicLink)}
                className="hover:text-[#e890a6] underline transition-colors"
              >
                {isMagicLink ? "Sign in with password" : "Sign in with passwordless link"}
              </button>
              <Link href="/track-order" className="hover:text-[#e890a6] underline transition-colors">
                Track Order without Login
              </Link>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-[#ffe4e1] text-center">
            <p className="text-xs text-[#8b7355] font-light">
              Don&apos;t have an account yet?{" "}
              <Link href="/account/register" className="text-[#4a3f35] font-medium underline hover:text-[#e890a6] transition-colors">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
