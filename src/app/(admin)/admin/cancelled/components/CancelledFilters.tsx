"use client";

import React from "react";
import { Search, RefreshCw } from "lucide-react";

interface CancelledFiltersProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  statusFilter: "cancelled" | "refund";
  setStatusFilter: (filter: "cancelled" | "refund") => void;
  onRefresh: () => void;
}

export default function CancelledFilters({
  searchQuery, setSearchQuery, statusFilter, setStatusFilter, onRefresh
}: CancelledFiltersProps) {
  return (
    <div className="animate-cancelled-node flex flex-col gap-6 mb-8 border-b border-white/[0.03] pb-6">
      
      {/* Upper Tab Switches Controls Row */}
      <div className="flex bg-[#0D0D0D] border border-white/[0.06] p-1 self-start">
        <button
          type="button"
          onClick={() => setStatusFilter("refund")}
          className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${
            statusFilter === "refund" ? "bg-[#D4AF37] text-[#0B0B0B]" : "text-[#5C5C5C] hover:text-white"
          }`}
        >
          Refunded Matrices
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter("cancelled")}
          className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-all ${
            statusFilter === "cancelled" ? "bg-red-500/20 text-red-400 border border-red-500/30" : "text-[#5C5C5C] hover:text-white"
          }`}
        >
          Cancelled Allocation Nodes
        </button>
      </div>

      {/* Search Layout Grid Frame */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full items-center">
        <div className="md:col-span-3 relative flex items-center bg-[#0D0D0D] border border-white/[0.04] px-4 h-11 focus-within:border-[#D4AF37]/30 transition-colors">
          <Search className="h-4 w-4 text-[#444444] mr-3" />
          <input
            type="text"
            placeholder="Search cancelled repository mapping tokens..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-xs tracking-wide text-white outline-none placeholder-[#444444]"
          />
        </div>
        
        <button
          type="button"
          onClick={onRefresh}
          className="bg-[#111111] border border-white/[0.06] hover:border-[#D4AF37]/20 h-11 text-[10px] font-bold uppercase tracking-widest text-[#888888] hover:text-[#D4AF37] transition-all flex items-center justify-center gap-2"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Sync Node</span>
        </button>
      </div>

    </div>
  );
}