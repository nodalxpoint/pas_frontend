"use client";

import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { productService } from "@/src/services/product.service";
import { Product } from "@/src/types/product";
import HomeProductCard from "./HomeProductCard";

gsap.registerPlugin(ScrollTrigger);

export default function NewArrivalsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    productService.getRecentProducts()
      .then((data) => setProducts(data.slice(0, 4))) // Showing top 4 latest
      .catch((err) => console.error("Error fetching recent:", err));
  }, []);

  useEffect(() => {
    if (products.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".recent-header > *", 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".recent-header", start: "top 85%" }}
      );
      gsap.fromTo(".recent-card", 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "expo.out", scrollTrigger: { trigger: ".recent-grid", start: "top 80%" }}
      );
    }, containerRef);
    return () => ctx.revert();
  }, [products]);

  if (products.length === 0) return null;

  return (
    <section ref={containerRef} className="relative bg-[#0B0B0B] py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="recent-header mb-16 text-center">
          <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#D4AF37]">Just Arrived</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-[#F8F6F2] md:text-[2.8rem]">
            Latest Allocations
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
        </div>

        <div className="recent-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className="recent-card">
              <HomeProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}