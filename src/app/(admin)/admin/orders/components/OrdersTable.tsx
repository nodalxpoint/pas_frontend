"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Copy, Check, ArrowLeft, ArrowRight } from "lucide-react";
import { OrderSummaryDto } from "@/src/services/admin.service";

interface OrdersTableProps {
  orders: OrderSummaryDto[];
  copiedKey: string;
  onCopyKey: (e: React.MouseEvent, key: string) => void;
  onDispatchClick: (e: React.MouseEvent, order: OrderSummaryDto) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function OrdersTable({
  orders, copiedKey, onCopyKey, onDispatchClick, currentPage, totalPages, onPageChange
}: OrdersTableProps) {
  const router = useRouter();

  // Custom localized date parser engine precisely mapping Angular helper algorithms
  const parseDtOfOpsLabel = (val: number | undefined) => {
    if (!val) return "—";
    const s = String(val);
    const d = new Date(`${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`);
    if (isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  };

  return (
    <div className="bg-[#0D0D0D] border border-white/[0.04] p-8">
      {orders.length === 0 ? (
        <div className="text-center py-16 text-[#5C5C5C] font-body text-xs uppercase tracking-widest">
          Queue Matrix Empty: No operations metrics found matching current filter definitions.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs font-body">
            <thead>
              <tr className="border-b border-white/[0.04] text-[#5C5C5C] uppercase tracking-wider">
                <th className="pb-4 font-semibold">Node Code</th>
                <th className="pb-4 font-semibold">Customer Metrics</th>
                <th className="pb-4 font-semibold">Financial Volume</th>
                <th className="pb-4 font-semibold">Logistics Execution Keys</th>
                <th className="pb-4 text-right font-semibold">Actions Grid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.02]">
              {orders.map((o) => {
                const trkKey = o.trckngKey || `TRK-${o.orderId}X7B`;
                return (
                  <tr
                    key={o.orderId}
                    onClick={() => router.push(`/admin/orders/${o.orderId}`)}
                    className="hover:bg-white/[0.01] transition-colors cursor-pointer group"
                  >
                    <td className="py-5 font-mono text-[#D4AF37]">#PAS-{o.orderId}</td>
                    <td className="py-5">
                      <p className="text-[#E8E8E8] font-semibold">{o.name}</p>
                      <p className="text-[10px] text-[#5C5C5C] mt-0.5">{parseDtOfOpsLabel(o.dtOfOps)}</p>
                    </td>
                    <td className="py-5 font-mono text-[#F8F6F2]">
                      £{o.amount.toLocaleString("en-GB")}
                    </td>
                    <td className="py-5 font-mono">
                      <button
                        type="button"
                        onClick={(e) => onCopyKey(e, trkKey)}
                        className="inline-flex items-center gap-2 px-2 py-1 bg-[#141414] border border-white/[0.04] text-[10px] text-[#888888] hover:text-[#D4AF37] transition-colors"
                      >
                        <span className="max-w-[120px] truncate">{trkKey}</span>
                        {copiedKey === trkKey ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </td>
                    <td className="py-5 text-right">
                      <button
                        type="button"
                        onClick={(e) => onDispatchClick(e, o)}
                        className="opacity-60 group-hover:opacity-100 bg-transparent border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0B0B] text-[#D4AF37] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest transition-all duration-300"
                      >
                        Dispatch Component
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* System Framework Pagination controls section */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center border-t border-white/[0.04] pt-6 mt-8">
          <span className="text-[10px] uppercase tracking-widest text-[#5C5C5C]">
            Index Node: {currentPage + 1} / {totalPages} Pages
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={currentPage === 0}
              onClick={() => onPageChange(currentPage - 1)}
              className="p-2 bg-[#141414] border border-white/[0.06] text-[#888888] hover:text-[#D4AF37] disabled:opacity-10 transition-colors"
            >
              <ArrowLeft className="h-3 w-3" />
            </button>
            <button
              type="button"
              disabled={currentPage >= totalPages - 1}
              onClick={() => onPageChange(currentPage + 1)}
              className="p-2 bg-[#141414] border border-white/[0.06] text-[#888888] hover:text-[#D4AF37] disabled:opacity-10 transition-colors"
            >
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}