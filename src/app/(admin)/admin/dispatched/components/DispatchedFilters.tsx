"use client";

import React from "react";
import { Search, RefreshCw } from "lucide-react";

interface DispatchedFiltersProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  onClear: () => void;
  onRefresh: () => void;
}

export default function DispatchedFilters({
  searchQuery, setSearchQuery, onClear, onRefresh
}: DispatchedFiltersProps) {
  return (
    <div className="animate-dispatched-node grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      
      {/* Dynamic Search Box Input */}
      <div className="md:col-span-3 relative flex items-center bg-[#0D0D0D] border border-white/[0.04] px-4 h-11 focus-within:border-[#D4AF37]/30 transition-colors">
        <Search className="h-4 w-4 text-[#444444] mr-3" />
        <input
          type="text"
          placeholder="Filter by dispatched tracking hash key nodes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-xs tracking-wide text-[#F8F6F2] outline-none placeholder-[#444444]"
        />
      </div>

      {/* Control Actions Buttons Grid */}
      <div className="flex gap-2 h-11">
        <button
          type="button"
          onClick={onClear}
          className="flex-1 bg-[#111111] border border-white/[0.06] hover:border-[#D4AF37]/20 text-[10px] font-bold uppercase tracking-widest text-[#666666] hover:text-[#F8F6F2] transition-colors"
        >
          Wipe
        </button>
        <button
          type="button"
          onClick={onRefresh}
          className="bg-[#111111] border border-white/[0.06] hover:border-[#D4AF37]/20 px-4 text-[#888888] hover:text-[#D4AF37] transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

    </div>
  );
}