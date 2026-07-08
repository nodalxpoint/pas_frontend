"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ShoppingCart, Check, Loader2 } from "lucide-react";
import { Product } from "@/src/types/product";
import { IMAGE_BASE_URL } from "@/src/lib/api-client";
// Import your cart service (assuming it's here based on your folder structure)
import { cartService } from "@/src/services/cart.service"; 

export default function HomeProductCard({ product }: { product: Product }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  // Determine base values
  const defaultVariant = product.variants?.find(v => v.stock > 0) || product.variants?.[0];
  const isOutOfStock = !product.variants?.some(v => v.stock > 0);
  
  const minPrice = product.variants?.length ? Math.min(...product.variants.map(v => v.price)) : 0;
  const maxPrice = product.variants?.length ? Math.max(...product.variants.map(v => v.price)) : 0;
  const priceDisplay = minPrice === maxPrice ? `£${minPrice}` : `£${minPrice} – £${maxPrice}`;

  const resolveImageUrl = (url: string | undefined | null) => {
    if (!url) return "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=600";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `${IMAGE_BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  const displayImage = resolveImageUrl(product.productImages?.[0]?.imageUrl);

  // 3D Tilt & Glowing Effect Logic
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    gsap.to(el, {
      rotateY: x * 10,
      rotateX: -y * 10,
      transformPerspective: 1200,
      boxShadow: "0 20px 50px rgba(0,0,0,0.8), 0 0 40px rgba(212,175,55,0.15)",
      borderColor: "rgba(212,175,55,0.3)",
      duration: 0.4,
      ease: "power2.out"
    });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: (e.clientX - left) - width / 2,
        y: (e.clientY - top) - height / 2,
        opacity: 0.15,
        duration: 0.3,
      });
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, { 
        rotateY: 0, 
        rotateX: 0, 
        boxShadow: "0 0 0 rgba(0,0,0,0)",
        borderColor: "rgba(255,255,255,0.04)",
        duration: 0.7, 
        ease: "power3.out" 
      });
    }
    if (glowRef.current) gsap.to(glowRef.current, { opacity: 0, duration: 0.5 });
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    if (isOutOfStock || isAdding || !defaultVariant) return;

    setIsAdding(true);
    try {
      // Plug your cart service here
      await cartService.addItem(defaultVariant.id, 1);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2500);
    } catch (error) {
      alert("Failed to add to cart. Stock might be unavailable.");
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <Link href={`/shop/${product.id}`} className="block relative" style={{ perspective: "1200px" }}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative flex flex-col overflow-hidden bg-[#0D0D0D] border border-white/[0.04] transition-colors duration-500 rounded-sm"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Dynamic Glare/Glow following cursor */}
        <div 
          ref={glowRef}
          className="pointer-events-none absolute w-64 h-64 bg-[#D4AF37] rounded-full blur-[80px] opacity-0 z-0"
        />

        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414] z-10">
          <img
            src={displayImage}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-[0.85] contrast-125"
          />
          {product.trending === "YES" && (
            <div className="absolute top-4 left-4 z-20 border border-[#D4AF37]/30 bg-[#0B0B0B]/80 px-3 py-1 text-[8px] font-bold uppercase tracking-widest text-[#D4AF37] backdrop-blur-md">
              Trending Asset
            </div>
          )}
          {isOutOfStock && (
            <div className="absolute top-4 right-4 z-20 bg-red-900/80 px-3 py-1 text-[8px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
              Depleted
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-7 bg-gradient-to-t from-[#060606] to-transparent z-10">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-[15px] font-semibold tracking-wide text-[#E8E8E8] line-clamp-1">
              {product.name}
            </h3>
            <span className="font-mono text-[13px] text-[#D4AF37]">
              {priceDisplay}
            </span>
          </div>

          <p className="mt-3 font-body text-[11px] leading-[1.7] text-[#666666] line-clamp-2">
            {product.description}
          </p>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock || isAdding || isAdded}
            className={`mt-6 flex w-full items-center justify-center gap-2 border py-3.5 text-center font-body text-[9px] font-bold uppercase tracking-[0.2em] transition-all duration-400 ${
              isAdded 
                ? "bg-green-900/20 border-green-500/50 text-green-400" 
                : isOutOfStock
                ? "bg-transparent border-white/[0.04] text-[#444] cursor-not-allowed"
                : "bg-transparent border-white/[0.08] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0B0B] hover:border-[#D4AF37]"
            }`}
          >
            {isAdded ? (
              <><Check className="h-3 w-3" /> Allocation Secured</>
            ) : isAdding ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : isOutOfStock ? (
              "Stock Depleted"
            ) : (
              <><ShoppingCart className="h-3 w-3" /> Acquire Component</>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}