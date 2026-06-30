"use client";

import React, { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import { Category } from "@/src/types/product";

interface CategoryFormModalProps {
  show: boolean;
  saving: boolean;
  editData: Category | null;
  onSubmit: (name: string) => void;
  onClose: () => void;
}

export default function CategoryFormModal({
  show, saving, editData, onSubmit, onClose
}: CategoryFormModalProps) {
  const [name, setName] = useState("");

  // Lifecycle adjustments mirroring Angular OnChanges parameters
  useEffect(() => {
    if (show) {
      setName(editData ? editData.name : "");
    }
  }, [show, editData]);

  if (!show) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit(name.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0D0D0D] border border-white/[0.08] w-full max-w-md p-8 shadow-2xl relative">
        
        {/* Close Button Anchor */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 text-[#444444] hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <h3 className="font-display text-[14px] font-bold uppercase tracking-[0.2em] text-[#E8E8E8] mb-6 border-b border-white/[0.04] pb-4">
          {editData ? "Modify System Cluster" : "Register Fresh Cluster"}
        </h3>

        <form onSubmit={handleFormSubmit} className="space-y-6">
          
          {/* Cluster Label Name Input Field */}
          <div>
            <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">
              Cluster Label Title Name
            </label>
            <input
              required
              type="text"
              placeholder="e.g., Performance Components"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={saving}
              className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs text-white outline-none tracking-wide transition-colors"
            />
          </div>

          {/* Core Committal Controls Row */}
          <div className="flex gap-4 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="flex-1 bg-transparent border border-white/[0.06] text-white hover:bg-white/[0.02] py-3 text-[10px] font-bold uppercase tracking-widest transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !name.trim()}
              className="flex-1 bg-[#D4AF37] hover:bg-[#EAD07B] disabled:bg-[#222222] disabled:text-[#555555] disabled:cursor-not-allowed text-[#0B0B0B] py-3 text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
              style={{ cursor: "pointer" }}
            >
              {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : editData ? "Save Update" : "Inject Entry"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}