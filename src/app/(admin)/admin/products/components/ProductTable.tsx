"use client";

import React from "react";
import { Eye, Edit3, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { Product } from "@/src/types/product";
import { IMAGE_BASE_URL } from "@/src/lib/api-client";

interface ProductTableProps {
  products: Product[];
  expandedProductId: number | null;
  setExpandedProductId: (id: number | null) => void;
  onViewDetails: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (id: number, name: string) => void;
}

export default function ProductTable({
  products, expandedProductId, setExpandedProductId, onViewDetails, onEdit, onDelete
}: ProductTableProps) {
  
  // URL breaking se bachne ke liye safe image resolver
  const resolveImageUrl = (url: string | undefined | null) => {
    if (!url) return "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=150";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `${IMAGE_BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-xs font-body">
        <thead>
          <tr className="border-b border-white/[0.04] text-[#5C5C5C] uppercase tracking-wider">
            <th className="pb-4 font-semibold">Component Identification</th>
            <th className="pb-4 font-semibold">Cluster Group</th>
            <th className="pb-4 font-semibold">Variants Span</th>
            <th className="pb-4 font-semibold">Net Stock Allocation</th>
            <th className="pb-4 text-right font-semibold">Operational Commands</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.02]">
          {products.map((p) => {
            const totalStock = p.variants?.reduce((sum, v) => sum + v.stock, 0) || 0;
            const isExpanded = expandedProductId === p.id;
            const minPrice = p.variants?.length ? Math.min(...p.variants.map(v => v.price)) : 0;
            const maxPrice = p.variants?.length ? Math.max(...p.variants.map(v => v.price)) : 0;

            // Safe URL resolver function use kiya yha par
            const primaryImg = p.productImages?.length
              ? resolveImageUrl(p.productImages[0].imageUrl)
              : "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=150";

            return (
              <React.Fragment key={p.id}>
                <tr className="hover:bg-white/[0.005] transition-colors group cursor-pointer" onClick={() => setExpandedProductId(isExpanded ? null : p.id)}>
                  <td className="py-5 flex items-center gap-4">
                    <div className="h-10 w-14 bg-[#141414] border border-white/[0.04] overflow-hidden relative">
                      <img 
                        src={primaryImg} 
                        alt={p.name} 
                        className="h-full w-full object-cover filter brightness-[0.7]" 
                        onError={(e) => {
                          // Agar URL format ke baad bhi koi specific asset load na ho sake toh handle fallback
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=150";
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-[#E8E8E8] font-semibold tracking-wide">{p.name}</p>
                      <p className="text-[10px] text-[#D4AF37] font-mono mt-0.5">
                        {minPrice === maxPrice ? `£${minPrice.toLocaleString()}` : `£${minPrice.toLocaleString()} – £${maxPrice.toLocaleString()}`}
                      </p>
                    </div>
                  </td>
                  <td className="py-5 text-[#888888]">{p.category?.name}</td>
                  <td className="py-5 font-mono text-[#666666] inline-flex items-center gap-1 mt-4">
                    <span>{p.variants?.length || 0} Dimensions</span>
                    {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  </td>
                  <td className="py-5">
                    <span className={`font-mono text-[10px] uppercase tracking-wider font-semibold ${totalStock === 0 ? "text-red-400" : totalStock <= 10 ? "text-amber-400" : "text-[#555555]"}`}>
                      {totalStock === 0 ? "Depleted Node" : `${totalStock} Units`}
                    </span>
                  </td>
                  <td className="py-5 text-right space-x-3" onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => onViewDetails(p)} className="text-[#444444] hover:text-white transition-colors p-1"><Eye className="h-4 w-4" /></button>
                    <button onClick={() => onEdit(p)} className="text-[#444444] hover:text-[#D4AF37] transition-colors p-1"><Edit3 className="h-4 w-4" /></button>
                    <button onClick={() => onDelete(p.id, p.name)} className="text-[#444444] hover:text-red-500 transition-colors p-1"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>

                {isExpanded && p.variants && (
                  <tr>
                    <td colSpan={5} className="bg-[#0A0A0A] px-8 py-4 border-l border-r border-white/[0.02]">
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {p.variants.map((v, idx) => (
                          <div key={idx} className="border border-white/[0.03] p-3 bg-[#111111]/60 font-mono text-[11px]">
                            <p className="text-[#666666] uppercase text-[9px] tracking-wider mb-1">Spec: <strong className="text-white">{v.size}</strong></p>
                            <p className="text-[#666666]">Price: <span className="text-[#D4AF37]">£{v.price}</span></p>
                            <p className="text-[#666666]">Stock: <span className="text-[#888888]">{v.stock} Pcs</span></p>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}