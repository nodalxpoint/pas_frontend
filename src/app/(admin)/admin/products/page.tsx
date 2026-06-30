"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { Plus, Loader2 } from "lucide-react";
import { requestAPI } from "@/src/lib/api-client";
import { Product, ProductVariant, Category } from "@/src/types/product";

// Modular Sub-components Imports
import ProductFilters from "./components/ProductFilters";
import ProductTable from "./components/ProductTable";
import ProductFormModal from "./components/ProductFormModal";
import ProductDetailModal from "./components/ProductDetailModal";

export default function AdminProductsPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<boolean>(false);
  const [expandedProductId, setExpandedProductId] = useState<number | null>(null);

  const [filters, setFilters] = useState({ searchQuery: "", filterCategory: "", filterTrending: "", filterStatus: "" });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize] = useState<number>(10);

  const [showFormModal, setShowFormModal] = useState<boolean>(false);
  const [showDetailModal, setShowDetailsModal] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState({ name: "", description: "", categoryId: 0, trending: "N", isActive: true });
  const [formVariants, setFormVariants] = useState<ProductVariant[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedFilesPreviews, setSelectedFilesPreviews] = useState<string[]>([]);
  const [deleteImageIds, setDeleteImageIds] = useState<number[]>([]);
  const [localImages, setLocalImages] = useState<any[]>([]);

  const loadSystemProducts = async () => {
    setLoading(true);
    try {
      let routeParams = `?page=${currentPage - 1}&size=${pageSize}&sort=name,asc`;
      if (filters.searchQuery.trim()) routeParams += `&keyword=${encodeURIComponent(filters.searchQuery.trim())}`;
      if (filters.filterCategory) routeParams += `&category=${filters.filterCategory}`;
      if (filters.filterTrending) routeParams += `&trending=${filters.filterTrending}`;

      const res = await requestAPI<any>(`/admin/getallproducts${routeParams}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` }
      });
      setProducts(res.content || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadSystemProducts(); }, [currentPage, filters.filterCategory, filters.filterTrending]);

  useEffect(() => {
    requestAPI<Category[]>("/categories/getAllCategories").then((res: Category[]) => setCategories(Array.isArray(res) ? res : []));
  }, []);

  const handleProductCommittal = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setActionLoading(true);
      const isEdit = !!editingProduct;
      const payload = new FormData();
      
      payload.append("product", JSON.stringify({
        name: formData.name.trim(),
        description: formData.description.trim(),
        categoryId: Number(formData.categoryId),
        trending: formData.trending,
        isActive: formData.isActive,
        variants: formVariants.map((v: ProductVariant) => ({
          ...(v.id ? { id: v.id } : {}),
          size: v.size.trim(),
          price: Number(v.price),
          stock: Number(v.stock)
        }))
      }));

      selectedFiles.forEach((file: File) => payload.append("images", file));
      
      if (isEdit) {
        const primaryImageId = localImages.find((img: any) => !deleteImageIds.includes(img.id))?.id || null;
        if (primaryImageId) payload.append("primaryImageId", String(primaryImageId));
        if (deleteImageIds.length) payload.append("deleteImageIds", deleteImageIds.join(","));
      }

      const url = isEdit ? `/admin/updateproduct/${editingProduct.id}` : "/admin/addproducts";
      await requestAPI(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` },
        body: payload
      });
      
      setShowFormModal(false);
      loadSystemProducts();
    } catch (err) {
      alert("Error processing transaction logs.");
    } finally {
      setActionLoading(false);
    }
  };

  const executeAssetRemoval = async (id: number, name: string) => {
    if (!confirm(`Wipe component node "${name}"?`)) return;
    await requestAPI(`/admin/deleteproduct/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${localStorage.getItem("admin_token")}` }}, true);
    loadSystemProducts();
  };

  if (loading) return <div className="min-h-screen bg-[#060606] flex items-center justify-center text-[#D4AF37]"><Loader2 className="h-6 w-6 animate-spin" /></div>;

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060606] text-[#F8F6F2] p-6 md:p-12">
      <div className="animate-prod-node flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/[0.04] pb-6 mb-10 gap-4">
        <div>
          <span className="font-body text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]">PAS Assets Repository</span>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8F6F2]">Hardware Components Matrix</h1>
        </div>
        <button 
          onClick={() => { 
            setEditingProduct(null); 
            setFormData({ name: "", description: "", categoryId: categories[0]?.id || 0, trending: "N", isActive: true }); 
            setFormVariants([{ size: "", price: 0, stock: 10 } as ProductVariant]); 
            setSelectedFiles([]); 
            setSelectedFilesPreviews([]); 
            setDeleteImageIds([]); 
            setLocalImages([]); 
            setShowFormModal(true); 
          }} 
          className="bg-[#D4AF37] text-[#0B0B0B] px-5 py-3 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Register New Component</span>
        </button>
      </div>

      <ProductFilters filters={filters} setFilters={setFilters} categories={categories} />

      <div className="animate-prod-node bg-[#0D0D0D] border border-white/[0.04] p-8">
        <ProductTable 
          products={products} 
          expandedProductId={expandedProductId} 
          setExpandedProductId={setExpandedProductId} 
          onViewDetails={(p: Product) => { setSelectedProduct(p); setShowDetailsModal(true); }} 
          onEdit={(p: Product) => { 
            setEditingProduct(p); 
            setFormData({ name: p.name, description: p.description || "", categoryId: p.category?.id || 0, trending: p.trending || "N", isActive: p.isActive }); 
            setFormVariants(p.variants ? p.variants.map((v: ProductVariant) => ({ ...v })) : []); 
            setLocalImages(p.productImages ? [...p.productImages] : []); 
            setDeleteImageIds([]);
            setSelectedFiles([]);
            setSelectedFilesPreviews([]);
            setShowFormModal(true); 
          }} 
          onDelete={executeAssetRemoval} 
        />
      </div>

      <ProductFormModal 
        show={showFormModal} 
        actionLoading={actionLoading} 
        categories={categories} 
        editingProduct={editingProduct} 
        formData={formData} 
        setFormData={setFormData} 
        formVariants={formVariants} 
        setFormVariants={setFormVariants} 
        selectedFilesPreviews={selectedFilesPreviews} 
        localImages={localImages} 
        deleteImageIds={deleteImageIds} 
        toggleDeleteImageId={(id: number) => setDeleteImageIds((prev: number[]) => prev.includes(id) ? prev.filter((i: number) => i !== id) : [...prev, id])} 
        handleFileAttachment={(e: React.ChangeEvent<HTMLInputElement>) => { 
          if (!e.target.files) return; 
          const files = Array.from(e.target.files); 
          setSelectedFiles((prev: File[]) => [...prev, ...files]); 
          files.forEach((f: File) => { 
            const r = new FileReader(); 
            r.onload = () => r.result && setSelectedFilesPreviews((prev: string[]) => [...prev, r.result as string]); 
            r.readAsDataURL(f); 
          }); 
        }} 
        setSelectedFiles={setSelectedFiles} 
        setSelectedFilesPreviews={setSelectedFilesPreviews} 
        onSubmit={handleProductCommittal} 
        onClose={() => setShowFormModal(false)} 
      />
      
      <ProductDetailModal show={showDetailModal} product={selectedProduct} onClose={() => setShowDetailsModal(false)} />
    </div>
  );
}