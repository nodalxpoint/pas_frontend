// src/app/(public)/order-success/page.tsx
"use client";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] flex flex-col items-center justify-center text-center p-6 text-[#F8F6F2]">
      <CheckCircle2 className="h-14 w-14 text-[#D4AF37] mb-6" strokeWidth={1.25} />
      <h1 className="font-display text-2xl font-bold tracking-[0.2em] uppercase mb-3">Allocation Successful</h1>
      <p className="max-w-sm font-body text-[13px] leading-[1.8] text-[#666666] mb-8">
        Your dynamic vehicle tuning hardware components are now securely mapped to standard logistical routing nodes.
      </p>
      <Link href="/" className="btn-gold px-8 py-3.5 text-[10px] tracking-widest uppercase">
        Return to Operational Interface
      </Link>
    </div>
  );
}