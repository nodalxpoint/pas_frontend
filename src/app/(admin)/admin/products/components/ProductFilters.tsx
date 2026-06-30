"use client";

import React from "react";
import { Search } from "lucide-react";
import { Category } from "@/src/types/product";

interface ProductFiltersProps {
  filters: { searchQuery: string; filterCategory: string; filterTrending: string; filterStatus: string };
  setFilters: React.Dispatch<React.SetStateAction<any>>;
  categories: Category[];
}

export default function ProductFilters({ filters, setFilters, categories }: ProductFiltersProps) {
  return (
    <div className="animate-prod-node grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="relative flex items-center bg-[#0D0D0D] border border-white/[0.04] px-4 h-11">
        <Search className="h-4 w-4 text-[#333333] mr-3" />
        <input
          type="text"
          placeholder="Filter components keywords..."
          value={filters.searchQuery}
          onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
          className="w-full bg-transparent text-xs tracking-wide outline-none text-white placeholder-[#333333]"
        />
      </div>
      <select
        value={filters.filterCategory}
        onChange={(e) => setFilters({ ...filters, filterCategory: e.target.value })}
        className="bg-[#0D0D0D] border border-white/[0.04] px-4 h-11 text-xs text-[#888888] outline-none"
      >
        <option value="">All Categories Clusters</option>
        {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
      </select>
      <select
        value={filters.filterTrending}
        onChange={(e) => setFilters({ ...filters, filterTrending: e.target.value })}
        className="bg-[#0D0D0D] border border-white/[0.04] px-4 h-11 text-xs text-[#888888] outline-none"
      >
        <option value="">Priority Selection Tiers</option>
        <option value="YES">High Tier Curation (YES)</option>
        <option value="NO">Standard Profiles (NO)</option>
      </select>
      <button 
        onClick={() => setFilters({ searchQuery: "", filterCategory: "", filterTrending: "", filterStatus: "" })}
        className="bg-[#111111] border border-white/[0.06] text-[#666666] hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors h-11"
      >
        Wipe Filter Configuration
      </button>
    </div>
  );
}