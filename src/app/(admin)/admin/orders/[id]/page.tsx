"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import gsap from "gsap";
import { ArrowLeft, Clock, CheckCircle2, XCircle, ShieldAlert, Loader2 } from "lucide-react";
import { IMAGE_BASE_URL, requestAPI } from "@/src/lib/api-client";

interface OrderItemDto {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  productName: string;
  imageUrl?: string;
  size?: string;
}

interface OrderDetailResponse {
  id: number;
  name: string;
  email: string;
  address: string;
  status: string;
  phone: number | null;
  createdAt: string;
  items: OrderItemDto[];
  payment?: { amount: number; paymentstatus: string } | null;
}

export default function AdminOrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params?.id ? Number(params.id) : null;
  const containerRef = useRef<HTMLDivElement>(null);

  const [order, setOrder] = useState<OrderDetailResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [statusUpdating, setStatusUpdating] = useState<boolean>(false);

  // ── 1. Load Single Order Matrix ────────────────────────────────────────────
  const loadOrderDetails = async () => {
    if (!orderId) return;
    try {
      const token = localStorage.getItem("admin_token") || "";
      const res = await requestAPI<OrderDetailResponse>(`/admin/order/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrder(res);
    } catch (err) {
      setError("Failed to query target order log registry.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadOrderDetails(); }, [orderId]);

  // ── 2. Entrance Timelines ──────────────────────────────────────────────────
  useEffect(() => {
    if (loading || error) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".animate-detail-node",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power4.out", stagger: 0.05 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [loading, error]);

  // ── 3. Patch Status Command Sequence ───────────────────────────────────────
  const updateStatusSequence = async (targetStatus: string) => {
    if (!order || !orderId) return;
    if (!confirm(`Transition order allocation node #${orderId} state parameters to "${targetStatus}"?`)) return;

    try {
      setStatusUpdating(true);
      const token = localStorage.getItem("admin_token") || "";
      // Angular PATCH URL structure matched with native mapping parameters
      await requestAPI(`/admin/order/${orderId}/status?status=${targetStatus}`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` }
      }, true);
      
      await loadOrderDetails();
    } catch (err) {
      alert("State mapping transaction request experienced a network breakdown.");
    } finally {
      setStatusUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060606] flex items-center justify-center text-[#D4AF37]">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[#060606] flex flex-col items-center justify-center text-[#B0B0B0]">
        <ShieldAlert className="h-10 w-10 text-red-500 mb-4" />
        <p className="font-body text-xs uppercase tracking-widest">{error || "Asset Mismatch"}</p>
      </div>
    );
  }

  const subtotal = order.items?.reduce((sum, i) => sum + i.price * i.quantity, 0) || 0;

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060606] text-[#F8F6F2] p-6 md:p-12">
      
      {/* Upper Navigation Command Row */}
      <div className="animate-detail-node border-b border-white/[0.04] pb-6 mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <button onClick={() => router.back()} className="group flex items-center gap-3 font-body text-[10px] font-bold uppercase tracking-widest text-[#888888] hover:text-[#D4AF37] transition-colors">
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Return to Grid Logs</span>
        </button>
        <div className="flex gap-3">
          {order.status !== "CANCELLED" && order.status !== "DELIVERED" && (
            <button
              disabled={statusUpdating}
              onClick={() => updateStatusSequence("CONFIRMED")}
              className="bg-transparent border border-emerald-500/30 hover:border-emerald-500 text-emerald-500 px-4 py-2 text-[9px] font-bold uppercase tracking-widest transition-colors"
            >
              Confirm Order
            </button>
          )}
          {order.status !== "CANCELLED" && (
            <button
              disabled={statusUpdating}
              onClick={() => updateStatusSequence("CANCELLED")}
              className="bg-transparent border border-red-500/30 hover:border-red-500 text-red-500 px-4 py-2 text-[9px] font-bold uppercase tracking-widest transition-colors"
            >
              Terminate Allocation
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* LEFT COLUMN: Customer & Items Breakdowns */}
        <div className="lg:col-span-8 space-y-6">
          <div className="animate-detail-node bg-[#0D0D0D] border border-white/[0.04] p-8">
            <span className="font-body text-[9px] uppercase tracking-widest text-[#D4AF37]">Registry Node Allocation</span>
            <h2 className="mt-2 font-display text-xl font-bold tracking-tight mb-6">#PAS-{order.id} Log</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-body border-b border-white/[0.04] pb-6 mb-6">
              <div>
                <p className="text-[#5C5C5C] uppercase tracking-wider mb-1">Customer Identifier</p>
                <p className="text-[#E8E8E8] font-semibold">{order.name}</p>
                <p className="text-[#888888] mt-0.5">{order.email}</p>
                <p className="text-[#888888]">{order.phone || "No Telephone Element"}</p>
              </div>
              <div>
                <p className="text-[#5C5C5C] uppercase tracking-wider mb-1">Logistics Destination</p>
                <p className="text-[#B0B0B0] leading-relaxed">{order.address}</p>
              </div>
            </div>

            {/* Items Sub-Grid Rows */}
            <h3 className="font-display text-[11px] font-bold uppercase tracking-widest text-[#5C5C5C] mb-4">Allocated Components List</h3>
            <div className="space-y-4">
              {order.items?.map((item) => {
                const imgPath = item.imageUrl ? `${IMAGE_BASE_URL}${item.imageUrl}` : "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=150";
                return (
                  <div key={item.id} className="flex justify-between items-center p-4 bg-[#141414]/40 border border-white/[0.02]">
                    <div className="flex gap-4 items-center">
                      <img src={imgPath} alt={item.productName} className="h-10 w-12 object-cover filter brightness-70 border border-white/[0.04]" />
                      <div>
                        <p className="font-display text-xs font-bold text-[#E8E8E8]">{item.productName}</p>
                        <p className="font-body text-[10px] text-[#666666] uppercase tracking-wider mt-0.5">Spec Profile: <span className="font-mono text-[#888888]">{item.size || "Standard"}</span></p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#B0B0B0]">{item.quantity} x £{item.price.toLocaleString("en-GB")}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Ledger Metrics */}
        <div className="lg:col-span-4 animate-detail-node bg-[#0D0D0D] border border-white/[0.04] p-8 space-y-6">
          <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#F8F6F2]/40">
            Allocation Metrics Tracker
          </h2>

          <div className="space-y-4 text-xs font-body border-b border-white/[0.04] pb-6">
            <div className="flex justify-between">
              <span className="text-[#666666]">Net Elements Sum</span>
              <span className="font-mono text-[#B0B0B0]">£{subtotal.toLocaleString("en-GB")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#666666]">Logistics Secure Duty</span>
              <span className="text-emerald-500 font-semibold tracking-wide uppercase text-[10px]">Included</span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-white/[0.02]">
              <span className="font-display text-[10px] font-bold uppercase tracking-wider text-[#E8E8E8]">Aggregate Charge</span>
              <span className="font-display text-xl font-bold text-[#D4AF37]">£{(order.payment?.amount || subtotal).toLocaleString("en-GB")}</span>
            </div>
          </div>

          <div>
            <p className="font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Current Flow State</p>
            <span className={`inline-block px-3 py-1 text-[10px] font-mono font-bold tracking-widest uppercase border ${
              order.status === "PENDING" ? "border-amber-500/20 bg-amber-500/5 text-amber-500" :
              order.status === "CANCELLED" ? "border-red-500/20 bg-red-500/5 text-red-500" :
              "border-emerald-500/20 bg-emerald-500/5 text-emerald-500"
            }`}>
              {order.status}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}