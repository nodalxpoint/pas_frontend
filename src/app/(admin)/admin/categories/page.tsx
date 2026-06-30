"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { Plus, Loader2, ShieldCheck } from "lucide-react";
import { requestAPI } from "@/src/lib/api-client";
import { Category } from "@/src/types/product";

// Modular Sub-components Framework Imports
import CategoryListTable from "./components/CategoryListTable";
import CategoryFormModal from "./components/CategoryFormModal";

export default function AdminCategoriesPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Core Categories State Layers
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  // Controls UI Modals States
  const [showFormModal, setShowFormModal] = useState<boolean>(false);
  const [editData, setEditData] = useState<Category | null>(null);

  // Success Notification Toast states
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // ── 1. Fetch Categories Logs Engine (Exact Route Sync) ────────────────────
  const loadCategoryClustersFromBackend = async () => {
    try {
      // Direct path synced safely with Spring Boot parameters
      const res = await requestAPI<Category[]>("/categories/getAllCategories");
      setCategories(Array.isArray(res) ? res : []);
    } catch (err) {
      console.error("Infrastructure categories collection fault:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategoryClustersFromBackend();
  }, []);

  // ── 2. Entrance Presentation Revelations ──────────────────────────────────
  useEffect(() => {
    if (loading) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".animate-cat-node",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power4.out", stagger: 0.05 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [loading]);

  // Toast notifier helper mirroring angular timing execution sequence
  const triggerSystemToastNotification = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // ── 3. Post/Put Save Command Multi-flows (Multipart/JSON Mappings) ─────────
  const handleCategoryFormSubmission = async (name: string) => {
    try {
      setSaving(true);
      const token = localStorage.getItem("admin_token") || "";
      const isEdit = !!editData;

      if (isEdit) {
        // ✅ UPDATE METHOD MATCHED EXACTLY WITH BACKEND: PUT /admin/updateCategory/{id}
        const updatedCat = await requestAPI<Category>(`/admin/updateCategory/${editData.id}`, {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify({ name })
        });
        setCategories(prev => prev.map(c => c.id === updatedCat.id ? updatedCat : c));
        triggerSystemToastNotification("Category update sync authorized successfully.");
      } else {
        // ✅ ADD METHOD MATCHED EXACTLY WITH BACKEND: POST /admin/addCategory
        const createdCat = await requestAPI<Category>("/admin/addCategory", {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: JSON.stringify({ name })
        });
        setCategories(prev => [...prev, createdCat]);
        triggerSystemToastNotification("Fresh cluster category successfully injected.");
      }

      setShowFormModal(false);
      setEditData(null);
    } catch (err) {
      triggerSystemToastNotification("Transaction aborted by database security pools.");
    } finally {
      setSaving(false);
    }
  };

  // ── 4. Delete Flow Core Executions ─────────────────────────────────────────
  const handleWipeRequest = async (id: number) => {
    if (!confirm("Wipe this component system cluster? Re-indexing parameters may break unmatched assets links.")) return;
    
    try {
      const token = localStorage.getItem("admin_token") || "";
      // ✅ DELETE ENDPOINT ALIGNED PRECISELY: DELETE /admin/deleteCategory/{id}
      await requestAPI(`/admin/deleteCategory/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      }, true);

      setCategories(prev => prev.filter(c => c.id !== id));
      triggerSystemToastNotification("System category reference node wiped safely.");
    } catch (err) {
      triggerSystemToastNotification("Wipe transaction rejected by constraint parameters blocks.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060606] flex items-center justify-center text-[#D4AF37]">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060606] text-[#F8F6F2] p-6 md:p-12">
      
      {/* Toast Notification Alert Layer banner */}
      {toastMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0D0D0D] border border-[#D4AF37]/30 text-[#D4AF37] text-[11px] uppercase tracking-widest font-mono font-bold px-5 py-3 shadow-2xl flex items-center gap-2">
          <ShieldCheck className="h-4 w-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Main Panel Title Layout Frame */}
      <div className="animate-cat-node flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/[0.04] pb-6 mb-10 gap-4">
        <div>
          <span className="font-body text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]">Structural Segments Matrix</span>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F8F6F2]">
            System Cluster Categories
          </h1>
        </div>
        <button
          type="button"
          onClick={() => { setEditData(null); setShowFormModal(true); }}
          className="bg-[#D4AF37] hover:bg-[#EAD07B] text-[#0B0B0B] px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
          style={{ cursor: "pointer" }}
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
          <span>Create Cluster Segment</span>
        </button>
      </div>

      {/* Primary Sub-component List Grid Render */}
      <div className="animate-cat-node">
        <CategoryListTable
          categories={categories}
          onEditClick={(cat) => { setEditData(cat); setShowFormModal(true); }}
          onDeleteClick={handleWipeRequest}
        />
      </div>

      {/* Inline Floating Form Modal Box Context */}
      <CategoryFormModal
        show={showFormModal}
        saving={saving}
        editData={editData}
        onSubmit={handleCategoryFormSubmission}
        onClose={() => { setShowFormModal(false); setEditData(null); }}
      />

    </div>
  );
}