"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { Loader2 } from "lucide-react";
import { requestAPI } from "@/src/lib/api-client";
import { OrderSummaryDto } from "@/src/services/admin.service";

// Modular Sub-components Imports
import OrdersFilters from "./components/OrdersFilters";
import OrdersTable from "./components/OrdersTable";
import DispatchModal from "./components/DispatchModal";

export default function AdminOrdersMainPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [orders, setOrders] = useState<OrderSummaryDto[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [dispatchLoading, setDispatchLoading] = useState<boolean>(false);

  // States
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize] = useState(10);
  
  const [copiedKey, setCopiedKey] = useState("");
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [pendingOrder, setPendingOrder] = useState<OrderSummaryDto | null>(null);

  // ── 1. Fetch Orders Stream Logic ───────────────────────────────────────────
  const fetchOperationsStreamLogs = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("admin_token") || "";
      const h = { Authorization: `Bearer ${token}` };

      // Check if keyword search is triggered
      if (searchQuery.trim()) {
        const res = await requestAPI<any>(`/admin/orders?trckngKey=${encodeURIComponent(searchQuery.trim())}&status=PENDING&page=${currentPage}&size=${pageSize}`, { headers: h });
        setOrders(res.content || []);
        setTotalPages(res.totalPages || 1);
      } else {
        // Normal list query allocation
        let queryPath = `/admin/orders?status=PENDING&page=${currentPage}&size=${pageSize}`;
        if (dateFrom) {
          const d = new Date(dateFrom);
          const formattedDate = d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
          queryPath += `&date=${formattedDate}`;
        }
        // ✅ FIXED: Changed 'routePath' to correct variable 'queryPath'
        const res = await requestAPI<any>(queryPath, { headers: h });
        setOrders(res.content || []);
        setTotalPages(res.totalPages || 1);
      }
    } catch (err) {
      console.error("Failed to query transaction registries matrices:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ FIXED: Updated to point to 'fetchOperationsStreamLogs'
  useEffect(() => { 
    fetchOperationsStreamLogs(); 
  }, [currentPage, dateFrom]);

  // Debounce search system algorithm mirroring Angular Subject rules
  // ✅ FIXED: Updated inner callback names to 'fetchOperationsStreamLogs'
  useEffect(() => {
    if (!searchQuery.trim()) {
      if (searchQuery === "") fetchOperationsStreamLogs();
      return;
    }
    const handlerDebounce = setTimeout(() => {
      setCurrentPage(0);
      fetchOperationsStreamLogs();
    }, 400);
    return () => clearTimeout(handlerDebounce);
  }, [searchQuery]);

  // ── 2. Entrance Animation Reveal Sequence ──────────────────────────────────
  useEffect(() => {
    if (loading) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".animate-orders-node",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power4.out", stagger: 0.04 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [loading]);

  // ── 3. Action Logic Gate Triggers ──────────────────────────────────────────
  const handleDispatchSequence = async () => {
    if (!pendingOrder) return;
    try {
      setDispatchLoading(true);
      const token = localStorage.getItem("admin_token") || "";
      
      await requestAPI(`/admin/dispatch/${pendingOrder.orderId}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      }, true);

      setOrders(prev => prev.filter(o => o.orderId !== pendingOrder.orderId));
      setShowConfirmPopup(false);
      setPendingOrder(null);
    } catch (err) {
      alert("Dispatch processing node experienced an integration breakdown.");
    } finally {
      setDispatchLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-[#060606] flex items-center justify-center text-[#D4AF37]"><Loader2 className="h-6 w-6 animate-spin" /></div>;

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060606] text-[#F8F6F2] p-6 md:p-12">
      
      <div className="animate-orders-node border-b border-white/[0.04] pb-6 mb-10">
        <span className="font-body text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]">PAS Operations Core</span>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8F6F2]">Pending Technical Allocations</h1>
      </div>

      {/* ✅ FIXED: Changed onRefresh handler reference to 'fetchOperationsStreamLogs' */}
      <OrdersFilters
        searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        dateFrom={dateFrom} setDateFrom={setDateFrom}
        onClear={() => { setSearchQuery(""); setDateFrom(""); setCurrentPage(0); }}
        onRefresh={fetchOperationsStreamLogs}
      />

      <div className="animate-orders-node">
        <OrdersTable
          orders={orders} copiedKey={copiedKey}
          onCopyKey={(e, key) => { e.stopPropagation(); navigator.clipboard.writeText(key).then(() => { setCopiedKey(key); setTimeout(() => setCopiedKey(""), 2000); }); }}
          onDispatchClick={(e, order) => { e.stopPropagation(); setPendingOrder(order); setShowConfirmPopup(true); }}
          currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage}
        />
      </div>

      <DispatchModal
        show={showConfirmPopup} order={pendingOrder} loading={dispatchLoading}
        onConfirm={handleDispatchSequence} onClose={() => { setShowConfirmPopup(false); setPendingOrder(null); }}
      />

    </div>
  );
}