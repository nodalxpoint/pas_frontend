"use client";

import React, { useState } from "react";
import { X, Plus, Loader2 } from "lucide-react";
import { Product, ProductVariant, Category } from "@/src/types/product";
import { IMAGE_BASE_URL } from "@/src/lib/api-client";

interface ProductFormModalProps {
  show: boolean;
  actionLoading: boolean;
  categories: Category[];
  editingProduct: Product | null;
  formData: any;
  setFormData: (val: any) => void;
  formVariants: ProductVariant[];
  setFormVariants: (val: any) => void;
  selectedFilesPreviews: string[];
  localImages: any[];
  deleteImageIds: number[];
  toggleDeleteImageId: (id: number) => void;
  handleFileAttachment: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDropFiles: (files: File[]) => void;
  setSelectedFiles: (val: any) => void;
  setSelectedFilesPreviews: (val: any) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export default function ProductFormModal({
  show, actionLoading, categories, editingProduct, formData, setFormData,
  formVariants, setFormVariants, selectedFilesPreviews, localImages, deleteImageIds,
  toggleDeleteImageId, handleFileAttachment, onDropFiles, setSelectedFiles, setSelectedFilesPreviews, onSubmit, onClose
}: ProductFormModalProps) {
  
  const [isDragging, setIsDragging] = useState(false);

  if (!show) return null;

  const addVariantNode = () => {
    const newVariant = { size: "", price: 0, stock: 10 } as unknown as ProductVariant;
    setFormVariants([...formVariants, newVariant]);
  };

  const resolveImageUrl = (url: string | undefined | null) => {
    if (!url) return "";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `${IMAGE_BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith("image/"));
      onDropFiles(files);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="bg-[#0D0D0D] border border-white/[0.08] w-full max-w-2xl p-8 shadow-2xl relative my-auto max-h-[88vh] overflow-y-auto custom-scrollbar">
        <button type="button" onClick={onClose} className="absolute top-6 right-6 text-[#444444] hover:text-white transition-colors">
          <X className="h-4 w-4" />
        </button>

        <h3 className="font-display text-[14px] font-bold uppercase tracking-[0.2em] text-[#E8E8E8] mb-8 border-b border-white/[0.04] pb-4">
          {editingProduct ? "Modify Hardware Registry Profile" : "Register Fresh Component Node"}
        </h3>

        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Component Label Title</label>
              <input required type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide text-white outline-none" />
            </div>
            <div>
              <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Structural Clustering Categories</label>
              <select value={formData.categoryId} onChange={(e) => setFormData({ ...formData, categoryId: Number(e.target.value) })} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide text-[#888888] outline-none">
                <option value={0}>Select Cluster Node</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Priority Operational Allocation</label>
              <select value={formData.trending} onChange={(e) => setFormData({ ...formData, trending: e.target.value })} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide text-[#888888] outline-none">
                <option value="NO">Standard Baseline Profile (NO)</option>
                <option value="YES">High Tier Curation Target (YES)</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Technical Summary Blueprint Description</label>
              <textarea rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 p-4 text-xs tracking-wide text-white outline-none resize-none" />
            </div>
          </div>

          {/* Media Dropzone with Drag and Drop Logic */}
          <div>
            <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-3">Hardware Visual Asset Media Dropzone</label>
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border border-dashed transition-colors duration-300 p-6 text-center cursor-pointer relative group ${isDragging ? 'border-[#D4AF37] bg-[#D4AF37]/10' : 'border-white/[0.08] bg-[#141414]/30 hover:bg-[#141414]/60'}`}
            >
              <input type="file" multiple accept="image/*" onChange={handleFileAttachment} className="absolute inset-0 opacity-0 cursor-pointer h-full w-full z-20" />
              <Plus className={`h-5 w-5 mx-auto mb-2 transition-colors ${isDragging ? 'text-white' : 'text-[#D4AF37]'}`} />
              <p className="font-body text-[11px] text-[#555555]">Click or drop media boundaries assets stream binaries</p>
            </div>

            {(selectedFilesPreviews.length > 0 || localImages.length > 0) && (
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 mt-4">
                {localImages.map((img) => {
                  const isDeleted = deleteImageIds.includes(img.id);
                  return (
                    <div key={img.id} className="relative aspect-square border border-white/[0.04] bg-black group">
                      <img 
                        src={resolveImageUrl(img.imageUrl)} 
                        alt="Product Node Asset"
                        className={`h-full w-full object-cover transition-all duration-300 ${isDeleted ? "opacity-20 brightness-50 grayscale" : "opacity-70 brightness-90 hover:opacity-100"}`} 
                      />
                      <button 
                        type="button" 
                        onClick={() => toggleDeleteImageId(img.id)} 
                        className={`absolute top-1 right-1 z-30 bg-black/80 p-1 text-white transition-colors ${isDeleted ? "text-red-500" : "hover:text-red-400"}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })}
                {selectedFilesPreviews.map((src, idx) => (
                  <div key={`new-preview-${idx}`} className="relative aspect-square border border-white/[0.04] bg-black">
                    <img src={src} alt="Upload Pipeline Preview" className="h-full w-full object-cover filter brightness-90" />
                    <button 
                      type="button" 
                      onClick={() => {
                        setSelectedFiles((prev: any[]) => prev.filter((_, i) => i !== idx));
                        setSelectedFilesPreviews((prev: any[]) => prev.filter((_, i) => i !== idx));
                      }} 
                      className="absolute top-1 right-1 z-30 bg-black/80 p-1 text-white hover:text-red-400"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Variants Grid */}
          <div className="border-t border-white/[0.04] pt-6">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#666666]">Specifications & Price Tiers Matrix</h4>
              <button type="button" onClick={addVariantNode} className="text-[#D4AF37] border border-[#D4AF37]/20 hover:border-[#D4AF37] px-3 py-1 text-[9px] font-bold uppercase tracking-widest transition-colors flex items-center gap-1">
                <Plus className="h-3 w-3" /> Add Dimension Tier
              </button>
            </div>

            <div className="space-y-3 max-h-40 overflow-y-auto custom-scrollbar pr-1">
              {formVariants.map((v, i) => (
                <div key={i} className="flex gap-4 items-center bg-[#141414] border border-white/[0.04] p-3">
                  <input required type="text" placeholder="Dimension profile spec" value={v.size} onChange={(e) => setFormVariants(formVariants.map((cell, idx) => idx === i ? { ...cell, size: e.target.value } : cell))} className="flex-1 bg-[#0D0D0D] border border-white/[0.06] focus:border-[#D4AF37]/50 h-9 px-3 text-xs text-white outline-none" />
                  <input required type="number" placeholder="Price (£)" value={v.price || ""} onChange={(e) => setFormVariants(formVariants.map((cell, idx) => idx === i ? { ...cell, price: Number(e.target.value) } : cell))} className="w-24 bg-[#0D0D0D] border border-white/[0.06] focus:border-[#D4AF37]/50 h-9 px-3 text-xs text-white outline-none font-mono" />
                  <input required type="number" placeholder="Stock" value={v.stock === 0 ? 0 : v.stock || ""} onChange={(e) => setFormVariants(formVariants.map((cell, idx) => idx === i ? { ...cell, stock: Number(e.target.value) } : cell))} className="w-24 bg-[#0D0D0D] border border-white/[0.06] focus:border-[#D4AF37]/50 h-9 px-3 text-xs text-white outline-none font-mono" />
                  {formVariants.length > 1 && (
                    <button type="button" onClick={() => setFormVariants(formVariants.filter((_, idx) => idx !== i))} className="text-[#444444] hover:text-red-500 transition-colors p-1"><X className="h-4 w-4" /></button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/[0.04] pt-6 flex gap-4">
            <button type="button" onClick={onClose} className="flex-1 bg-transparent border border-white/[0.06] text-white hover:bg-white/[0.02] py-3.5 text-[10px] font-bold uppercase tracking-widest transition-colors">Abort Integration</button>
            <button type="submit" disabled={actionLoading} className="flex-1 bg-[#D4AF37] hover:bg-[#EAD07B] text-[#0B0B0B] py-3.5 text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
              {actionLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Authorize Component Committal"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}