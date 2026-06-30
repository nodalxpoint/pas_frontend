"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { Loader2, CheckCircle, XCircle, ShieldAlert, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { requestAPI } from "@/src/lib/api-client";
import { OrderSummaryDto } from "@/src/services/admin.service";

export default function AdminOrdersTabsPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [orders, setOrders] = useState<OrderSummaryDto[]>([]);
  const [currentTab, setCurrentTab] = useState<"DELIVERED" | "CANCELLED">("DELIVERED");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchTabOrders = async (status: "DELIVERED" | "CANCELLED") => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("admin_token") || "";
      const res = await requestAPI<any>(`/admin/orders?status=${status}&page=0&size=50`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res?.content || []);
    } catch (err) {
      setError("Failed to sync structural allocation history logs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTabOrders(currentTab);
  }, [currentTab]);

  useEffect(() => {
    if (loading || error) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".animate-tab-node",
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power4.out", stagger: 0.04 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [loading, error]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060606] text-[#F8F6F2] p-6 md:p-12">
      
      {/* Upper Navigation Command */}
      <div className="animate-tab-node border-b border-white/[0.04] pb-6 mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="font-body text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]">PAS Terminal History</span>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8F6F2]">
            Allocation History Registry
          </h1>
        </div>
        
        {/* Toggle Custom Tab Control */}
        <div className="flex bg-[#0D0D0D] border border-white/[0.06] p-1">
          <button
            onClick={() => setCurrentTab("DELIVERED")}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${
              currentTab === "DELIVERED" ? "bg-[#D4AF37] text-[#0B0B0B]" : "text-[#666666] hover:text-white"
            }`}
          >
            Delivered Nodes
          </button>
          <button
            onClick={() => setCurrentTab("CANCELLED")}
            className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${
              currentTab === "CANCELLED" ? "bg-red-500/20 text-red-400 border border-red-500/30" : "text-[#666666] hover:text-white"
            }`}
          >
            Terminated Nodes
          </button>
        </div>
      </div>

      {/* Main Ledger Table Grid */}
      <div className="animate-tab-node bg-[#0D0D0D] border border-white/[0.04] p-8">
        {loading ? (
          <div className="flex justify-center py-12 text-[#D4AF37]"><Loader2 className="h-6 w-6 animate-spin" /></div>
        ) : error ? (
          <div className="flex items-center justify-center gap-2 text-xs text-red-400 py-8"><ShieldAlert className="h-4 w-4" /> {error}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 text-[#444444] font-body text-xs uppercase tracking-widest">No transaction state matches this registry point.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs font-body">
              <thead>
                <tr className="border-b border-white/[0.04] text-[#5C5C5C] uppercase tracking-wider">
                  <th className="pb-4 font-semibold">Token Code</th>
                  <th className="pb-4 font-semibold">Client Target</th>
                  <th className="pb-4 font-semibold">Financial Volume</th>
                  <th className="pb-4 text-right font-semibold">Logistics Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.02]">
                {orders.map((o) => (
                  <tr
                    key={o.orderId}
                    onClick={() => router.push(`/admin/orders/${o.orderId}`)}
                    className="hover:bg-white/[0.01] transition-colors cursor-pointer"
                  >
                    <td className="py-4 font-mono text-[#888888]">#PAS-{o.orderId}</td>
                    <td className="py-4 text-[#E8E8E8] font-medium">{o.name}</td>
                    <td className="py-4 font-mono">£{o.amount.toLocaleString("en-GB")}</td>
                    <td className="py-4 text-right">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[9px] font-bold tracking-widest uppercase border ${
                        currentTab === "DELIVERED" ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-500" : "border-red-500/20 bg-red-500/5 text-red-500"
                      }`}>
                        {currentTab === "DELIVERED" ? <CheckCircle className="h-2.5 w-2.5" /> : <XCircle className="h-2.5 w-2.5" />}
                        {o.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}