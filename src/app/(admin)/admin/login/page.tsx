"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ShieldCheck, Eye, EyeOff, Loader2 } from "lucide-react";
import { requestAPI } from "@/src/lib/api-client";

export default function AdminLoginPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".animate-login-box",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power4.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all identity credentials fields.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Working Spring Boot Endpoint Sync
      const response = await requestAPI<{ token: string; email?: string }>("/admin/login", {
        method: "POST",
        body: JSON.stringify({ 
          email: email.trim(), 
          password: password.trim() 
        }),
      });

      if (response && response.token) {
        localStorage.setItem("admin_token", response.token);
        if (response.email) {
          localStorage.setItem("admin_email", response.email);
        } else {
          localStorage.setItem("admin_email", email.trim());
        }
        
        // ✅ FIXED REDIRECT: Ab login hote hi direct dashboard load hoga
        router.push("/admin/dashboard");
      } else {
        setError("Invalid credentials returned from authentication node cluster.");
      }
    } catch (err: any) {
      console.error("Authentication node failure sequence:", err);
      setError("Invalid email or password. Please verify system security metrics.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060606] text-[#F8F6F2] flex items-center justify-center p-6 relative overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 75%)",
          filter: "blur(60px)",
        }}
      />

      <div className="animate-login-box opacity-0 w-full max-w-md bg-[#0D0D0D] border border-white/[0.04] p-8 md:p-10 shadow-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex h-12 w-12 items-center justify-center bg-[#141414] border border-white/[0.06] mb-4">
            <ShieldCheck className="h-5 w-5 text-[#D4AF37]" strokeWidth={1.5} />
          </div>
          <span className="block font-body text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]">PAS Core Security</span>
          <h1 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F8F6F2]">
            Authorize Admin Node
          </h1>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/5 border border-red-500/20 text-red-400 font-body text-[11px] uppercase tracking-wider text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLoginSubmit} className="space-y-6" noValidate>
          <div>
            <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Identity Email</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} placeholder="admin@pas.tech" className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/40 h-11 px-4 text-xs tracking-wide text-white outline-none transition-colors placeholder-[#333333]" />
          </div>

          <div>
            <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Security Cipher Key</label>
            <div className="relative flex items-center bg-[#141414] border border-white/[0.06] focus-within:border-[#D4AF37]/40 transition-colors">
              <input required type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} placeholder="••••••••••••" className="w-full bg-transparent h-11 px-4 text-xs tracking-widest text-white outline-none placeholder-[#333333]" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} tabIndex={-1} className="px-4 text-[#444444] hover:text-white transition-colors h-full flex items-center">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-[#D4AF37] hover:bg-[#EAD07B] disabled:bg-[#222222] disabled:text-[#555555] text-[#0B0B0B] py-3.5 font-display text-[10px] font-bold uppercase tracking-[0.25em] transition-colors duration-400 flex items-center justify-center gap-2 shadow-xl" style={{ cursor: "pointer" }}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Request Core Access"}
          </button>
        </form>

        <p className="mt-8 text-center font-body text-[8px] uppercase tracking-[0.15em] text-[#333333]">System IP & device clusters are tracked under local administrative protocols</p>
      </div>
    </div>
  );
}