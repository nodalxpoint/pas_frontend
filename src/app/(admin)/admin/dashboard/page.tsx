"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { adminService, DashboardStats, OrderSummaryDto } from "@/src/services/admin.service";
import { Package, Truck, FileText, TrendingUp, ShieldAlert, Loader2, ArrowUpRight } from "lucide-react";

interface DayBar {
  label: string;
  date: string;
  count: number;
  revenue: number;
  pct: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<OrderSummaryDto[]>([]);
  const [chartBars, setChartBars] = useState<DayBar[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const containerRef = useRef<HTMLDivElement>(null);
  const adminEmail = typeof window !== "undefined" ? localStorage.getItem("admin_email") || "admin@pas.tech" : "admin";
  const adminName = adminEmail.split("@")[0];

  // ── 1. Load Systems Core Memory Nodes ──────────────────────────────────────
  useEffect(() => {
    adminService.getDashboardMetrics()
      .then((data) => {
        setStats(data.stats);
        setRecentOrders(data.recentOrders);
        buildChartMetricsEngine(data.allOrdersForChart);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not authorize or parse systemic active repository operations nodes.");
        setLoading(false);
      });
  }, []);

  // ── 2. Re-Engineered Native Charts Engine ──────────────────────────────────
  const buildChartMetricsEngine = (ordersList: OrderSummaryDto[]) => {
    const now = new Date();
    const days: DayBar[] = [];

    // Last 7 trading loops mapping logic matching your exact angular chart rules
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(now.getDate() - i);
      d.setHours(0, 0, 0, 0);
      
      days.push({
        label: d.toLocaleDateString("en-GB", { weekday: "short" }),
        date: d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
        count: 0,
        revenue: 0,
        pct: 0
      });
    }

    ordersList.forEach((o) => {
      const oDate = new Date(o.createdAt);
      const formattedStr = oDate.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
      const bucket = days.find(b => b.date === formattedStr);
      if (bucket) {
        bucket.count++;
        bucket.revenue += o.amount || 0;
      }
    });

    const maxCount = Math.max(...days.map(d => d.count), 1);
    days.forEach(d => { d.pct = (d.count / maxCount) * 100; });
    setChartBars(days);
  };

  // ── 3. GSAP Structural Reveal Sequence ──────────────────────────────────────
  useEffect(() => {
    if (loading || error) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".animate-core-node",
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power4.out", stagger: 0.04 }
      );
      
      // Animate custom architectural chart lines columns dynamically
      gsap.fromTo(".chart-bar-fill",
        { scaleY: 0 },
        { scaleY: 1, duration: 1.2, transformOrigin: "bottom center", ease: "expo.out", delay: 0.3 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [loading, error]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060606] flex items-center justify-center text-[#D4AF37]">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#060606] flex flex-col items-center justify-center p-6 text-center text-[#B0B0B0]">
        <ShieldAlert className="h-8 w-8 text-red-500 mb-4" />
        <p className="font-body text-xs uppercase tracking-widest leading-relaxed">{error}</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060606] text-[#F8F6F2] p-6 md:p-12">
      
      {/* Top Welcome Title Grid Block */}
      <div className="animate-core-node flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/[0.04] pb-8 mb-12 gap-6">
        <div>
          <span className="font-body text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]">System Administration Core</span>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8F6F2] capitalize">
            Command Center &bull; {adminName} 👋
          </h1>
        </div>
        <div className="flex gap-4">
          <Link href="/admin/orders" className="bg-[#111111] border border-white/[0.06] hover:border-[#D4AF37]/20 px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center gap-2">
            <span>Review Active Queues</span>
          </Link>
        </div>
      </div>

      {/* Numerical Stats Counters Layout Grid (Brabus Dark Theme) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: "Pipeline Gross Volume", value: `£${stats?.totalRevenue.toLocaleString("en-GB")}`, icon: TrendingUp },
          { label: "Pending Allocation Load", value: stats?.pendingOrders, icon: Package },
          { label: "Dispatched Logistics Nodes", value: stats?.dispatchedOrders, icon: Truck },
          { label: "Hardware Assets Inventory", value: stats?.totalProducts, icon: FileText }
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="animate-core-node bg-[#0D0D0D] border border-white/[0.04] p-6 flex flex-col justify-between group hover:border-[#D4AF37]/15 transition-all duration-300">
              <div className="flex justify-between items-center mb-4">
                <span className="font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] group-hover:text-[#888888] transition-colors">{stat.label}</span>
                <Icon className="h-3.5 w-3.5 text-[#D4AF37]/30 group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-[#F8F6F2]">{stat.value}</span>
            </div>
          );
        })}
      </div>

      {/* Dual Column Bottom Split: Charts Grid + Recent Queue Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COMPONENT COLUMN: Dynamic Custom Analytics Chart */}
        <div className="lg:col-span-7 bg-[#0D0D0D] border border-white/[0.04] p-8 flex flex-col justify-between min-h-[380px] animate-core-node">
          <div>
            <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#F8F6F2]/40 mb-2">
              7-Day Allocation Performance Load
            </h3>
            <p className="font-body text-[10px] uppercase tracking-wider text-[#444444]">Quantified Systemic Registration Invariants</p>
          </div>

          {/* Graphical Blueprint Column Grid Lines Layout */}
          <div className="flex items-end justify-between gap-2 h-48 pt-6 border-b border-white/[0.03]">
            {chartBars.map((bar, i) => (
              <div key={i} className="flex flex-col items-center flex-1 h-full justify-end group">
                <div className="relative w-full flex justify-center">
                  {/* Floating Micro-data Value Layer */}
                  <span className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-[#141414] border border-white/[0.06] text-[#D4AF37] font-mono text-[9px] px-1.5 py-0.5 transition-opacity duration-200">
                    £{bar.revenue}
                  </span>
                </div>
                {/* Column Node Block Graphic Fill */}
                <div 
                  className="chart-bar-fill w-6 sm:w-8 bg-gradient-to-t from-[#141414] to-[#D4AF37]/70 transition-all duration-300 group-hover:to-[#D4AF37]" 
                  style={{ height: `${bar.pct}%` }}
                />
                <span className="mt-3 font-body text-[9px] uppercase tracking-wider text-[#5C5C5C] group-hover:text-[#888888]">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COMPONENT COLUMN: Live Activity Log Streams */}
        <div className="lg:col-span-5 bg-[#0D0D0D] border border-white/[0.04] p-8 flex flex-col animate-core-node">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#F8F6F2]/40">
              Live Allocation Registries
            </h3>
            <Link href="/admin/orders" className="text-[#D4AF37] font-body text-[9px] uppercase tracking-widest inline-flex items-center gap-1 hover:underline">
              <span>View Log</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="divide-y divide-white/[0.02] flex-1">
            {recentOrders.length === 0 ? (
              <p className="font-body text-xs text-[#444444] uppercase tracking-widest py-8">Registry cache memory nodes clear.</p>
            ) : (
              recentOrders.map((order) => (
                <div key={order.orderId} className="py-4 flex justify-between items-center font-body text-xs first:pt-0 last:pb-0 group">
                  <div>
                    <p className="font-display text-[#E8E8E8] font-bold tracking-wide group-hover:text-[#D4AF37] transition-colors">
                      {order.name}
                    </p>
                    <p className="text-[10px] text-[#5C5C5C] mt-0.5 font-mono">ID: #PAS-{order.orderId}</p>
                  </div>
                  <span className="font-mono text-[#B0B0B0] font-semibold text-right">
                    £{order.amount.toLocaleString("en-GB")}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}