"use client";

import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { productService } from "@/src/services/product.service";
import { Product } from "@/src/types/product";
import HomeProductCard from "./HomeProductCard";

gsap.registerPlugin(ScrollTrigger);

export default function ProductsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    productService.getTrendingProducts()
      .then((data) => setProducts(data.slice(0, 3)))
      .catch((err) => console.error("Error fetching trending:", err));
  }, []);

  useEffect(() => {
    if (products.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".trending-header > *", 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".trending-header", start: "top 85%" }}
      );
      gsap.fromTo(".trending-card", 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "expo.out", scrollTrigger: { trigger: ".trending-grid", start: "top 80%" }}
      );
    }, containerRef);
    return () => ctx.revert();
  }, [products]);

  if (products.length === 0) return null;

  return (
    <section ref={containerRef} className="relative bg-[#060606] py-32 md:py-44 border-t border-white/[0.03]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="trending-header mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]">High Priority</span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-[#F8F6F2] md:text-[3.2rem]">
              Trending Hardware
            </h2>
          </div>
          <p className="max-w-xs font-body text-[13px] font-light leading-[1.8] text-[#888888]">
            The most sought-after components in our network. Engineered for peak performance.
          </p>
        </div>

        <div className="trending-grid grid grid-cols-1 gap-8 md:grid-cols-3">
          {products.map((product) => (
            <div key={product.id} className="trending-card">
              <HomeProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}