"use client";

import React from "react";
import { X, Box, CheckCircle, AlertTriangle } from "lucide-react";
import { Product } from "@/src/types/product";
import { IMAGE_BASE_URL } from "@/src/lib/api-client";

interface ProductDetailModalProps {
  show: boolean;
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailModal({ show, product, onClose }: ProductDetailModalProps) {
  if (!show || !product) return null;

  const displayImage = product.productImages?.length
    ? `${IMAGE_BASE_URL}${product.productImages[0].imageUrl}`
    : "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=300";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="bg-[#0D0D0D] border border-white/[0.08] w-full max-w-lg p-8 shadow-2xl relative max-h-[80vh] overflow-y-auto custom-scrollbar">
        <button onClick={onClose} className="absolute top-6 right-6 text-[#444444] hover:text-white transition-colors"><X className="h-4 w-4" /></button>
        <div className="flex items-center gap-4 border-b border-white/[0.04] pb-6 mb-6">
          <div className="h-12 w-16 bg-[#141414] border border-white/[0.04] overflow-hidden">
            <img src={displayImage} alt={product.name} className="h-full w-full object-cover filter brightness-50" />
          </div>
          <div>
            <span className="font-body text-[8px] uppercase tracking-widest text-[#D4AF37]">{product.category?.name}</span>
            <h3 className="font-display text-sm font-bold text-white mt-0.5">{product.name}</h3>
          </div>
        </div>
        <div className="space-y-4 text-xs font-body text-[#888888] leading-relaxed">
          <p>{product.description || "No documentation provided."}</p>
          <div className="border-t border-white/[0.04] pt-4 space-y-2">
            {product.variants?.map((v, i) => (
              <div key={i} className="flex justify-between font-mono py-1">
                <span className="text-white">{v.size}</span>
                <span>Price: <strong className="text-[#D4AF37]">£{v.price}</strong> &bull; Stock: <strong>{v.stock} Pcs</strong></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}