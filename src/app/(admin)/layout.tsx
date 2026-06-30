"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { 
  LayoutDashboard, ShoppingCart, Sliders, Truck, CheckCircle2, 
  AlertOctagon, Layers, LogOut, Menu, X, ChevronLeft, ChevronRight, ShieldCheck 
} from "lucide-react";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  route: string;
}

export default function AdminGlobalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const sidebarRef = useRef<HTMLDivElement>(null);

  // ── 1. Core State Matrix Mappings ──────────────────────────────────────────
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [adminEmail, setAdminEmail] = useState<string>("admin@pas.tech");
  
  // Real-time systemic tracking format precisely matching Angular expressions
  const todayLabel = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const email = localStorage.getItem("admin_email") || "admin@pas.tech";
      setAdminEmail(email);
    }
  }, []);

  const adminInitials = adminEmail.split("@")[0].substring(0, 2).toUpperCase();
  const adminName = adminEmail.split("@")[0];

  // ── 2. Unified Navigation Routes Matrix ────────────────────────────────────
  const menuItems: MenuItem[] = [
    { id: "dashboard",  label: "Dashboard",       icon: LayoutDashboard, route: "/admin/dashboard" },
    { id: "products",   label: "Asset Catalog",   icon: Sliders,         route: "/admin/products" },
    { id: "orders",     label: "Pending Orders",  icon: ShoppingCart,    route: "/admin/orders" },
    { id: "dispatched", label: "Dispatched Logs",  icon: Truck,           route: "/admin/dispatched" },
    { id: "delivered",  label: "Delivered Nodes",  icon: CheckCircle2,    route: "/admin/delivered" },
    { id: "refunded",   label: "Terminated Logs", icon: AlertOctagon,    route: "/admin/cancelled" },
    { id: "categories", label: "System Clusters",  icon: Layers,          route: "/admin/categories" },
  ];

  // Dynamic Page Heading Resolution logic
  const currentActiveMatch = menuItems.find(item => pathname?.startsWith(item.route));
  const pageTitleDisplay = currentActiveMatch ? currentActiveMatch.label : "Admin Framework Terminal";

  // ── 3. Authorization Terminations Handling (JWT Eraser) ───────────────────
  const handleSecureSystemExit = () => {
    if (!confirm("Are you sure you want to terminate your active admin core session?")) return;
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_email");
    router.push("/admin/login"); // Redirect precisely to working auth location
  };

  // GSAP animation for mobile sidebar drawer sliding actions
  useEffect(() => {
    if (mobileSidebarOpen) {
      gsap.fromTo(".mobile-sidebar-layer", 
        { x: "-100%" }, 
        { x: 0, duration: 0.4, ease: "power3.out" }
      );
    }
  }, [mobileSidebarOpen]);

  return (
    <div className="min-h-screen bg-[#060606] flex text-[#F8F6F2] font-body overflow-hidden">
      
      {/* ── DESKTOP STICKY SIDEBAR DRAWER PANEL ── */}
      <aside 
        ref={sidebarRef}
        className={`hidden md:flex flex-col justify-between border-r border-white/[0.04] bg-[#0A0A0A] h-screen sticky top-0 transition-all duration-300 z-40 flex-shrink-0 ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="space-y-8 flex flex-col pt-6">
          
          {/* Upper Logo Layout Segment */}
          <div className={`flex items-center border-b border-white/[0.04] pb-6 px-5 justify-between ${sidebarCollapsed ? "flex-col gap-4" : ""}`}>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-[#D4AF37] flex-shrink-0 animate-pulse" strokeWidth={1.5} />
              {!sidebarCollapsed && (
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-[#F8F6F2]">
                  PAS Core Node
                </span>
              )}
            </div>
            
            {/* Collapse Interaction Node Controller */}
            <button 
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="text-[#444444] hover:text-[#D4AF37] transition-colors"
            >
              {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>

          {/* Dynamic Link Elements Stream Matrix loop */}
          <nav className="flex flex-col px-3 space-y-1.5" role="list">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.route;
              return (
                <Link
                  key={item.id}
                  href={item.route}
                  className={`flex items-center gap-3.5 h-11 transition-all duration-300 border relative group ${
                    sidebarCollapsed ? "justify-center px-0 rounded-none" : "px-4"
                  } ${
                    isActive
                      ? "border-[#D4AF37]/20 bg-[#D4AF37]/[0.03] text-[#D4AF37] font-semibold"
                      : "border-transparent text-[#666666] hover:text-[#B0B0B0] hover:bg-white/[0.01]"
                  }`}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} />
                  {!sidebarCollapsed && (
                    <span className="text-[11px] uppercase tracking-wider font-medium">{item.label}</span>
                  )}
                  {/* Micro tooltip support for collapsed visual flows */}
                  {sidebarCollapsed && (
                    <div className="absolute left-full ml-4 bg-[#0D0D0D] border border-white/[0.08] text-[#D4AF37] text-[9px] uppercase tracking-widest font-mono font-bold px-2 py-1 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-50 shadow-xl">
                      {item.label}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile Core Wrapper */}
        <div className="border-t border-white/[0.04] p-4 space-y-3 bg-[#080808]">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3 px-2 py-1">
              <div className="h-8 w-8 rounded-none bg-[#141414] border border-white/[0.08] flex items-center justify-center font-mono text-[11px] font-bold text-[#D4AF37]">
                {adminInitials}
              </div>
              <div className="truncate text-left">
                <p className="text-xs text-[#E8E8E8] font-semibold capitalize truncate">{adminName}</p>
                <p className="text-[9px] text-[#444444] truncate">{adminEmail}</p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleSecureSystemExit}
            className={`w-full flex items-center gap-3.5 h-10 px-4 text-[11px] font-medium uppercase tracking-wider text-[#444444] hover:text-red-400 border border-transparent hover:border-red-500/10 hover:bg-red-500/5 transition-colors ${
              sidebarCollapsed ? "justify-center px-0" : ""
            }`}
            style={{ cursor: "pointer" }}
          >
            <LogOut className="h-4 w-4 flex-shrink-0" strokeWidth={1.5} />
            {!sidebarCollapsed && <span>Wipe Token</span>}
          </button>
        </div>
      </aside>

      {/* ── RESPONSIVE MOBILE NAVIGATION SLIDEOUT OVERLAY DRAWER ── */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 md:hidden flex">
          <div className="mobile-sidebar-layer bg-[#0A0A0A] w-72 h-full border-r border-white/[0.06] p-6 flex flex-col justify-between transform -translate-x-full">
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b border-white/[0.04] pb-5">
                <span className="font-display text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">PAS core drawer</span>
                <button type="button" onClick={() => setMobileSidebarOpen(false)} className="text-[#666666] hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="flex flex-col space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.id}
                      href={item.route}
                      onClick={() => setMobileSidebarOpen(false)}
                      className={`flex items-center gap-4 h-12 px-4 border text-[11px] font-medium uppercase tracking-wider ${
                        pathname === item.route ? "border-[#D4AF37]/30 bg-[#D4AF37]/5 text-[#D4AF37]" : "border-transparent text-[#666666]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={handleSecureSystemExit}
              className="h-12 border border-red-500/20 bg-red-500/5 text-red-400 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-widest w-full"
            >
              <LogOut className="h-4 w-4" />
              <span>Terminate Core Auth</span>
            </button>
          </div>
        </div>
      )}

      {/* ── MAIN ADMINISTRATIVE UTILITIES PANEL SHELL FRAMEWORK ── */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Upper Master Utility Command Bar */}
        <header className="h-16 border-b border-white/[0.04] bg-[#0A0A0A] px-6 md:px-12 flex items-center justify-between flex-shrink-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden text-[#888888] hover:text-white transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] border-l-2 border-[#D4AF37] pl-3">
              {pageTitleDisplay}
            </h2>
          </div>

          <div className="hidden sm:block text-right font-mono text-[10px] text-[#444444] uppercase tracking-wider">
            {todayLabel}
          </div>
        </header>

        {/* Inner Content Grid Node Stream Container Layout */}
        <main className="flex-1 overflow-y-auto bg-[#060606] custom-scrollbar relative">
          {children}
        </main>

      </div>

    </div>
  );
}