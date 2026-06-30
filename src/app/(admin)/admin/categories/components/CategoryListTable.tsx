"use client";

import React from "react";
import { Edit3, Trash2, Layers } from "lucide-react";
import { Category } from "@/src/types/product";

interface CategoryListTableProps {
  categories: Category[];
  onEditClick: (cat: Category) => void;
  onDeleteClick: (id: number) => void;
}

export default function CategoryListTable({
  categories, onEditClick, onDeleteClick
}: CategoryListTableProps) {
  return (
    <div className="bg-[#0D0D0D] border border-white/[0.04] p-8">
      <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#F8F6F2]/40 mb-6">
        Active Structural Clusters Indexes
      </h3>

      {categories.length === 0 ? (
        <div className="text-center py-12 text-[#444444] font-body text-xs uppercase tracking-widest">
          No categories registered in system network registry.
        </div>
      ) : (
        <div className="divide-y divide-white/[0.03]">
          {categories.map((c) => (
            <div
              key={c.id}
              className="flex justify-between items-center py-4 group first:pt-0 last:pb-0"
            >
              {/* Left Identity Segment */}
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 bg-[#141414] border border-white/[0.04] flex items-center justify-center text-[#5C5C5C] group-hover:text-[#D4AF37] transition-colors duration-300">
                  <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="font-display text-sm font-semibold text-[#E8E8E8] tracking-wide transition-colors duration-300 group-hover:text-white">
                    {c.name}
                  </span>
                  <p className="font-mono text-[9px] text-[#444444] mt-0.5 uppercase tracking-wider">CLUSTER-REF: PAS-CAT-{c.id}</p>
                </div>
              </div>

              {/* Right Administrative Commands Actions Column Grid */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onEditClick(c)}
                  className="text-[#3E3E3E] hover:text-[#D4AF37] transition-colors p-1"
                >
                  <Edit3 className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteClick(c.id)}
                  className="text-[#3E3E3E] hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}