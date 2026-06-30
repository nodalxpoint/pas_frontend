"use client";

import React, { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import gsap from "gsap";
import { ArrowLeft, ShieldCheck, Zap, Gauge, Loader2 } from "lucide-react";
import { productService } from "@/src/services/product.service";
import { cartService } from "@/src/services/cart.service";
import { Product, ProductVariant } from "@/src/types/product";
import { IMAGE_BASE_URL } from "@/src/lib/api-client";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id ? Number(params.id) : null;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [actionLoading, setActionLoading] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const imgWrapperRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const checkoutBtnRef = useRef<HTMLButtonElement>(null);

  // ── 1. Fetch live operation allocation metrics ──────────────────────────────
  useEffect(() => {
    if (!id) return;

    productService.getProductById(id)
      .then((data) => {
        setProduct(data);
        if (data.variants && data.variants.length > 0) {
          setSelectedVariant(data.variants[0]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading technical asset sequence:", err);
        setLoading(false);
      });
  }, [id]);

  // ── 2. GSAP Entrance and Magnetic Interactions ──────────────────────────────
  useEffect(() => {
    if (loading || !product) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(backBtnRef.current, { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6 })
        .fromTo(imgWrapperRef.current, { scale: 1.05, opacity: 0, clipPath: "inset(0 100% 0 0)" }, { scale: 1, opacity: 1, clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "power4.inOut" }, 0.2)
        .fromTo(".animate-fade-up", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08 }, 0.4);

      if (checkoutBtnRef.current) {
        const btn = checkoutBtnRef.current;
        const onMouseMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(btn, { x: x * 0.3, y: y * 0.3, scale: 1.02, duration: 0.3, ease: "power2.out" });
        };
        const onMouseLeave = () => {
          gsap.to(btn, { x: 0, y: 0, scale: 1, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        };
        btn.addEventListener("mousemove", onMouseMove);
        btn.addEventListener("mouseleave", onMouseLeave);
        return () => {
          btn.removeEventListener("mousemove", onMouseMove);
          btn.removeEventListener("mouseleave", onMouseLeave);
        };
      }
    }, containerRef);

    return () => ctx.revert();
  }, [loading, product]);

  // ── 3. Add to Cart Logic via Guest Token ────────────────────────────────────
  const handleAllocationSequence = async () => {
    if (!selectedVariant || !selectedVariant.id) return;
    
    try {
      setActionLoading(true);
      // Spring Boot call mapping
      await cartService.addItem(selectedVariant.id, 1);
      
      // Direct acquisition bridge redirects to cart
      router.push("/cart");
    } catch (error) {
      console.error("Allocation operational breakdown:", error);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B0B] text-[#D4AF37]">
        <Loader2 className="h-8 w-8 animate-spin" strokeWidth={1.5} />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0B0B] text-center p-6">
        <h2 className="font-display text-lg tracking-[0.2em] text-[#D4AF37] mb-4">COMPONENT ARCHIVE INVARIANT OUT OF BOUNDS</h2>
        <button onClick={() => router.push("/")} className="btn-ghost">Return to Base</button>
      </div>
    );
  }

  // Dynamic values computation
  const displayImage = product.productImages && product.productImages.length > 0
    ? `${IMAGE_BASE_URL}${product.productImages[0].imageUrl}`
    : "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200";

  const activePrice = selectedVariant 
    ? `£${selectedVariant.price.toLocaleString('en-GB')}` 
    : "POA";

  // Dynamic Metrics engine extracted from Spring Boot categories parameters
  const operationalMetrics = [
    { label: "Operation Status", value: product.isActive ? "ACTIVE" : "RESERVED", icon: Zap },
    { label: "Allocation Allocation", value: product.trending === "YES" ? "HIGH TIER" : "STANDARD", icon: Gauge },
    { label: "Stock Availability", value: selectedVariant ? `${selectedVariant.stock} Units` : "POA", icon: ShieldCheck }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0B0B0B] text-[#F8F6F2] pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        <button
          ref={backBtnRef}
          onClick={() => router.back()}
          className="group mb-10 flex items-center gap-3 font-body text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B0B0B0] hover:text-[#D4AF37] transition-colors duration-300 focus-visible:outline-none"
          style={{ opacity: 0 }}
        >
          <ArrowLeft className="h-3 w-3 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Exit Acquisition Layer</span>
        </button>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          
          {/* LEFT IMAGE FRAMEWORK */}
          <div className="lg:col-span-6 lg:sticky lg:top-36 overflow-hidden">
            <div
              ref={imgWrapperRef}
              className="relative aspect-[4/3] w-full border border-white/[0.04] bg-[#141414] overflow-hidden group shadow-2xl"
              style={{ opacity: 0 }}
            >
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent" />
              <img
                src={displayImage}
                alt={product.name}
                className="h-full w-full object-cover filter brightness-95 contrast-[1.03] scale-100 transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
          </div>

          {/* RIGHT METRICS ARCHITECTURE */}
          <div ref={rightPanelRef} className="lg:col-span-6 flex flex-col">
            <div className="animate-fade-up border-b border-white/[0.05] pb-8">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">
                {product.category?.name || "Premium Component"}
              </span>
              <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#F8F6F2] md:text-4xl lg:text-5xl">
                {product.name}
              </h1>
              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-display text-2xl font-medium tracking-tight text-[#D4AF37]">
                  {activePrice}
                </span>
                <span className="font-body text-[11px] text-[#666666] uppercase tracking-[0.15em]">UK Duty & Handling Included</span>
              </div>
            </div>

            {/* Dynamic Variant Selector Matrix (Sizes / Types) */}
            {product.variants && product.variants.length > 1 && (
              <div className="animate-fade-up mt-8">
                <h3 className="font-display text-[9px] font-bold uppercase tracking-[0.3em] text-[#666666] mb-3">
                  Select Specifications Matrix
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      className={`px-4 py-2 text-[11px] font-body tracking-wider transition-all duration-300 border ${
                        selectedVariant?.id === v.id
                          ? "border-[#D4AF37] bg-[#D4AF37]/5 text-[#D4AF37]"
                          : "border-white/[0.06] bg-transparent text-[#888888] hover:border-white/20"
                      }`}
                    >
                      {v.size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="animate-fade-up mt-8">
              <p className="font-body text-[14px] font-light leading-[1.85] text-[#B0B0B0]">
                {product.description}
              </p>
            </div>

            <div className="animate-fade-up mt-10 grid grid-cols-3 gap-4 border-b border-t border-white/[0.05] py-8">
              {operationalMetrics.map((metric, i) => {
                const MetricIcon = metric.icon;
                return (
                  <div key={i} className="flex flex-col items-center text-center p-3 border border-white/[0.02] bg-[#141414]/40">
                    <MetricIcon className="h-4 w-4 text-[#D4AF37]/80 mb-3" strokeWidth={1.5} />
                    <span className="font-display text-[11px] font-semibold text-[#F8F6F2] tracking-wide">{metric.value}</span>
                    <span className="mt-1 font-body text-[8px] font-medium uppercase tracking-wider text-[#666666]">{metric.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Technical Blueprint Specifications Table */}
            <div className="animate-fade-up mt-10">
              <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-[#F8F6F2]/50 mb-4">
                Technical Blueprint Specs
              </h3>
              <div className="flex flex-col border-t border-white/[0.04]">
                <div className="flex items-center justify-between py-4 border-b border-white/[0.04] font-body text-[13px]">
                  <span className="font-light text-[#666666]">Allocation Category</span>
                  <span className="font-normal text-[#E6E1D6] tracking-wide">{product.category?.name}</span>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-white/[0.04] font-body text-[13px]">
                  <span className="font-light text-[#666666]">Selected Profile Specification</span>
                  <span className="font-normal text-[#E6E1D6] tracking-wide">{selectedVariant?.size || "Standard"}</span>
                </div>
                <div className="flex items-center justify-between py-4 border-b border-white/[0.04] font-body text-[13px]">
                  <span className="font-light text-[#666666]">Created Operations Node</span>
                  <span className="font-normal text-[#E6E1D6] tracking-wide text-xs">{new Date(product.createdAt).toLocaleDateString('en-GB')}</span>
                </div>
              </div>
            </div>

            {/* Action Deployment Matrix */}
            <div className="animate-fade-up mt-12">
              <button
                ref={checkoutBtnRef}
                onClick={handleAllocationSequence}
                disabled={actionLoading || !selectedVariant || selectedVariant.stock <= 0}
                className="w-full bg-[#D4AF37] hover:bg-[#EAD07B] disabled:bg-[#222222] disabled:text-[#555555] disabled:cursor-not-allowed text-[#0B0B0B] py-4 text-center font-display text-[11px] font-bold uppercase tracking-[0.25em] transition-colors duration-400 will-change-transform shadow-xl flex items-center justify-center gap-2"
                style={{ cursor: "pointer" }}
              >
                {actionLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : selectedVariant && selectedVariant.stock <= 0 ? (
                  "Specification Out of Stock"
                ) : (
                  "Initiate Secure Allocation Sequence"
                )}
              </button>
              <p className="mt-4 text-center font-body text-[10px] uppercase tracking-widest text-[#666666]/50">
                Encrypted System Node &bull; Global Secure Courier Guaranteed
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}