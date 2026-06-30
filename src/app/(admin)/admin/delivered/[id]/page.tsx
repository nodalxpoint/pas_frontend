"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import gsap from "gsap";
import { ArrowLeft, ShieldCheck, Loader2 } from "lucide-react";
import { requestAPI, IMAGE_BASE_URL } from "@/src/lib/api-client";

// ✅ LOCAL ISOLATED EXPLICIT INTERFACES: Avoids dynamic module cross-import issues
interface DeliveredOrderItem {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  productName: string;
  imageUrl?: string;
  size?: string;
}

interface DeliveredOrderResponse {
  id: number;
  name: string;
  email: string;
  address: string;
  status: string;
  phone: number | null;
  createdAt: string;
  items: DeliveredOrderItem[];
  payment?: { amount: number; paymentstatus: string } | null;
}

export default function DeliveredOrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id ? Number(params.id) : null;

  const [order, setOrder] = useState<DeliveredOrderResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;
    const token = localStorage.getItem("admin_token") || "";

    requestAPI<DeliveredOrderResponse>(`/admin/order/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setOrder(res);
      setLoading(false);
    })
    .catch(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (loading || !order) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".animate-detail-node",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power4.out", stagger: 0.05 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [loading, order]);

  if (loading) return <div className="min-h-screen bg-[#060606] flex items-center justify-center text-[#D4AF37]"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  if (!order) return <div className="min-h-screen bg-[#060606] text-center p-12 text-[#666666]">RECORD INVARIANT CORRUPTED</div>;

  // ✅ FIXED RED LINE REDUCE: Accumulator type signature enforced safely mirroring your exact calculation rules
  const subtotal = order.items?.reduce((sum: number, item: DeliveredOrderItem) => sum + (item.price * item.quantity), 0) || 0;
  const aggregateTotal = order.payment?.amount || subtotal;

  const staticTimelineSteps = [
    { label: "Order Placed", done: true, active: false },
    { label: "Confirmed Operations", done: true, active: false },
    { label: "Logistics Dispatched", done: true, active: false },
    { label: "Terminal Delivered", done: true, active: true }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060606] text-[#F8F6F2] p-6 md:p-12">
      
      <button onClick={() => router.back()} className="animate-detail-node group mb-10 flex items-center gap-3 font-body text-[10px] font-semibold uppercase tracking-widest text-[#666666] hover:text-[#D4AF37] transition-colors">
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
        <span>Return to Archived Grid</span>
      </button>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
        
        {/* LEFT CARD MATRIX */}
        <div className="lg:col-span-8 space-y-6">
          <div className="animate-detail-node bg-[#0D0D0D] border border-white/[0.04] p-8">
            <span className="font-body text-[9px] uppercase tracking-widest text-[#D4AF37]">Archived Fulfilled Ledger</span>
            <h2 className="mt-2 font-display text-xl font-bold tracking-tight mb-8">Node #PAS-{order.id}</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 pt-4 border-t border-white/[0.02]">
              {staticTimelineSteps.map((step, i) => (
                <div key={i} className="p-4 bg-[#141414]/30 border border-white/[0.03] text-center flex flex-col items-center">
                  <div className={`h-2 w-2 rounded-full mb-3 ${step.active ? "bg-emerald-500 shadow-lg shadow-emerald-500/40" : "bg-[#222222]"}`} />
                  <span className={`font-display text-[10px] uppercase tracking-wider ${step.active ? "text-emerald-400 font-bold" : "text-[#555555]"}`}>{step.label}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-body border-b border-white/[0.04] pb-6 mb-6">
              <div>
                <p className="text-[#5C5C5C] uppercase tracking-wider mb-2">Customer Profile</p>
                <p className="text-[#E8E8E8] font-semibold text-sm">{order.name}</p>
                <p className="text-[#666666] mt-0.5">{order.email}</p>
                <p className="text-[#666666]">{order.phone || "No Contact Code"}</p>
              </div>
              <div>
                <p className="text-[#5C5C5C] uppercase tracking-wider mb-2">Logistical Destination</p>
                <p className="text-[#B0B0B0] leading-relaxed font-light">{order.address}</p>
              </div>
            </div>

            <h3 className="font-display text-[11px] font-bold uppercase tracking-widest text-[#5C5C5C] mb-4">Delivered Hardware Assets</h3>
            <div className="space-y-4">
              {order.items?.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-4 bg-[#141414]/20 border border-white/[0.02]">
                  <div className="flex gap-4 items-center">
                    <div className="h-10 w-12 bg-black border border-white/[0.04] overflow-hidden">
                      <img src={item.imageUrl ? `${IMAGE_BASE_URL}${item.imageUrl}` : "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=100"} className="h-full w-full object-cover filter brightness-50" />
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold text-[#E8E8E8]">{item.productName}</p>
                      <p className="font-body text-[9px] text-[#5C5C5C] uppercase tracking-wider mt-0.5">Dimension Matrix: <span className="font-mono text-[#888888]">{item.size || "Standard"}</span></p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#B0B0B0]">{item.quantity} x £{item.price.toLocaleString("en-GB")}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT METRICS BLOCK */}
        <div className="lg:col-span-4 animate-detail-node bg-[#0D0D0D] border border-white/[0.04] p-8 space-y-6">
          <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#F8F6F2]/40">Logistical Valuation</h3>
          
          <div className="space-y-4 text-xs font-body border-b border-white/[0.04] pb-6">
            <div className="flex justify-between">
              <span className="text-[#666666]">Net Elements Sum</span>
              <span className="font-mono text-[#B0B0B0]">£{subtotal.toLocaleString("en-GB")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#666666]">Complimentary Logistics</span>
              <span className="text-emerald-500 font-semibold uppercase text-[10px] tracking-wide">Released</span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-white/[0.02]">
              <span className="font-display text-[10px] font-bold uppercase tracking-wider text-[#E8E8E8]">Aggregate Paid Volume</span>
              <span className="font-display text-xl font-bold text-[#D4AF37]">£{aggregateTotal.toLocaleString("en-GB")}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#4A4A4A]">
            <ShieldCheck className="h-4 w-4 text-emerald-500/60" />
            <span className="font-body text-[9px] uppercase tracking-wider">Node Safely Terminated &bull; Ledger Locked</span>
          </div>
        </div>

      </div>

    </div>
  );
}