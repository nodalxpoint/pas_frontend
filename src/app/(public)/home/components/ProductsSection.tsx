"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsap } from "@/src/hooks/useGsap";
import { productService } from "@/src/services/product.service";
import { Product } from "@/src/types/product";
import { IMAGE_BASE_URL } from "@/src/lib/api-client";

gsap.registerPlugin(ScrollTrigger);

export default function ProductsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch live operational hardware metrics
  useEffect(() => {
    productService.getTrendingProducts()
      .then((data) => {
        // Sirf top 3 products showcase karenge home page matrix par
        setProducts(data.slice(0, 3));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching trending car assets:", err);
        setLoading(false);
      });
  }, []);

  useGsap<HTMLDivElement>(() => {
    if (loading || products.length === 0) return;

    // Header sequence entry layout logic
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".products-heading",
        start: "top 85%",
      }
    });

    tl.fromTo(".products-eyebrow",
      { opacity: 0, y: 15, letterSpacing: "0.2em" },
      { opacity: 1, y: 0, letterSpacing: "0.35em", duration: 0.8, ease: "power3.out" }
    )
    .fromTo(".products-title",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power4.out" },
      "-=0.5"
    )
    .fromTo(".products-body",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.6"
    );

    // Grid row layout entrance handling
    gsap.fromTo(".product-premium-card",
      { y: 70, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".products-grid",
          start: "top 80%",
        }
      }
    );
  }, [loading, products]);

  if (loading) {
    return (
      <section className="bg-[#0B0B0B] py-32 text-center text-[#666666] font-body text-xs uppercase tracking-widest">
        Loading Elite Components...
      </section>
    );
  }

  return (
    <section ref={containerRef} className="relative bg-[#0B0B0B] py-32 md:py-44 overflow-hidden border-t border-white/[0.03]">
      <div className="pointer-events-none absolute left-[-15%] bottom-[10%] h-[550px] w-[750px] opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)",
          filter: "blur(60px)"
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="products-heading mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="products-eyebrow eyebrow opacity-0">Elite Curation</span>
            <h2 className="products-title mt-6 font-display text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#F8F6F2] md:text-[2.8rem] opacity-0">
              Bespoke Components &<br />Genuine Hardware Assets
            </h2>
          </div>
          <p className="products-body max-w-xs font-body text-[13px] font-light leading-[1.9] text-[#B0B0B0] opacity-0 md:mb-2">
            Engineered allocations down to sub-millimeter tolerances. Reserved exclusively for elite operational tiers.
          </p>
        </div>

        <div className="products-grid grid grid-cols-1 gap-8 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Fallback if no images array loaded from Spring Boot
  const displayImage = product.productImages && product.productImages.length > 0
    ? `${IMAGE_BASE_URL}${product.productImages[0].imageUrl}`
    : "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=600";

  // Dynamic variants display minimum baseline configuration price
  const basePrice = product.variants && product.variants.length > 0
    ? `£${product.variants[0].price.toLocaleString('en-GB')}`
    : "POA";

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    gsap.to(el, {
      rotateY: x * 6,
      rotateX: -y * 6,
      transformPerspective: 1000,
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const onMouseLeave = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "power2.out" });
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="product-premium-card group relative flex flex-col overflow-hidden bg-[#141414] border border-white/[0.04] transition-all duration-400 hover:border-[#D4AF37]/20"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1C1C]">
        <div className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" aria-hidden="true" />
        <img
          src={displayImage}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 contrast-105"
        />
        <div className="absolute top-4 left-4 z-20 border border-white/[0.08] bg-[#0B0B0B]/70 px-3 py-1 text-[9px] font-semibold uppercase tracking-widest text-[#D4AF37] backdrop-blur-sm">
          {product.category?.name || "Component"}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-8 bg-gradient-to-b from-transparent to-[#0B0B0B]/50">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[14px] font-bold tracking-wide text-[#F8F6F2] line-clamp-1">
            {product.name}
          </h3>
          <span className="font-display text-[13px] font-medium text-[#D4AF37] tracking-tight whitespace-nowrap">
            {basePrice}
          </span>
        </div>

        <p className="mt-4 font-body text-[12px] leading-[1.6] text-[#666666] line-clamp-2 transition-colors duration-300 group-hover:text-[#888888]">
          {product.description}
        </p>

        <Link
          href={`/shop/${product.id}`}
          className="mt-8 flex items-center justify-center border border-white/[0.06] bg-transparent py-3 text-center font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#F8F6F2] transition-all duration-400 group-hover:bg-[#D4AF37] group-hover:text-[#0B0B0B] group-hover:border-[#D4AF37]"
        >
          Acquire Hardware Component
        </Link>
      </div>
    </div>
  );
}