"use client";

import React from "react";
import { Send, Loader2 } from "lucide-react";
import { OrderSummaryDto } from "@/src/services/admin.service";

interface DispatchModalProps {
  show: boolean;
  order: OrderSummaryDto | null;
  loading: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export default function DispatchModal({ show, order, loading, onConfirm, onClose }: DispatchModalProps) {
  if (!show || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0D0D0D] border border-white/[0.08] w-full max-w-md p-8 text-center shadow-2xl relative">
        <Send className="mx-auto h-8 w-8 text-[#D4AF37] mb-6 animate-pulse" strokeWidth={1.25} />
        <h3 className="font-display text-[14px] font-bold uppercase tracking-[0.2em] text-[#E8E8E8] mb-3">
          Authorize Logistics Clearance
        </h3>
        <p className="font-body text-[12px] leading-[1.8] text-[#666666] mb-8">
          Are you prepared to launch secure logistics routing parameters for asset token <span className="text-[#D4AF37] font-mono">#PAS-{order.orderId}</span> allocated under client identity <span className="text-white font-semibold">{order.name}</span>?
        </p>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-transparent border border-white/[0.08] text-white hover:bg-white/[0.02] py-3 text-[10px] font-bold uppercase tracking-widest transition-colors"
          >
            Abort Sequence
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 bg-[#D4AF37] hover:bg-[#EAD07B] text-[#0B0B0B] py-3 text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Authorize Release"}
          </button>
        </div>
      </div>
    </div>
  );
}