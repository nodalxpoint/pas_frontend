"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { cartService, CartItem } from "@/src/services/cart.service";
import { IMAGE_BASE_URL } from "@/src/lib/api-client";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    cartService.fetchCart().then(() => setLoading(false));
    const unsubscribe = cartService.subscribe((updatedItems) => {
      setItems(updatedItems);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading && items.length > 0 && containerRef.current) {
      gsap.fromTo(".cart-item-row", 
        { opacity: 0, x: -20 }, 
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }
      );
    }
  }, [loading, items.length]);

  const subtotal = items.reduce((sum, i) => sum + i.currentPrice * i.quantity, 0);

  const resolveImageUrl = (url: string) => {
    if (url.startsWith("http")) return url;
    return `${IMAGE_BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  if (loading) return <div className="min-h-screen bg-[#060606] flex items-center justify-center text-[#D4AF37]">Loading Vault...</div>;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#060606] flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 rounded-full bg-[#111] flex items-center justify-center border border-white/[0.05] mb-8">
          <ShoppingBag className="w-8 h-8 text-[#555]" />
        </div>
        <h2 className="font-display text-3xl text-white mb-4">Your Vault is Empty</h2>
        <p className="text-[#666] font-body text-[13px] mb-8">No hardware allocations found in your current session.</p>
        <Link href="/home" className="border border-[#D4AF37]/50 text-[#D4AF37] px-8 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-[#D4AF37] hover:text-black transition-colors">
          Explore Assets
        </Link>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-[#060606] pt-32 pb-24 text-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <h1 className="font-display text-3xl font-semibold mb-12 border-b border-white/[0.04] pb-6">
          Allocation Ledger
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.cartItemId} className="cart-item-row flex flex-col sm:flex-row gap-6 p-6 bg-[#0B0B0B] border border-white/[0.04] relative group">
                <div className="w-24 h-24 bg-[#141414] border border-white/[0.02] shrink-0">
                  <img src={resolveImageUrl(item.imageUrl)} alt={item.productName} className="w-full h-full object-cover filter brightness-90" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-medium text-white">{item.productName}</h3>
                    <p className="font-mono text-xs text-[#888] mt-1">Spec: {item.size}</p>
                  </div>
                  <div className="font-mono text-[#D4AF37] text-sm mt-4 sm:mt-0">£{item.currentPrice}</div>
                </div>

                <div className="flex items-center sm:flex-col justify-between sm:justify-center gap-4">
                  <div className="flex items-center border border-white/[0.06] bg-[#111]">
                    <button onClick={() => cartService.decrement(item.variantId)} className="px-3 py-1 text-[#888] hover:text-white">-</button>
                    <span className="font-mono text-xs w-6 text-center">{item.quantity}</span>
                    <button onClick={() => cartService.increment(item.variantId)} className="px-3 py-1 text-[#888] hover:text-white">+</button>
                  </div>
                  <button onClick={() => cartService.removeItem(item.cartItemId)} className="text-[#444] hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Checkout Box */}
          <div className="lg:col-span-1">
            <div className="bg-[#0B0B0B] border border-white/[0.04] p-8 sticky top-24 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <h2 className="font-display text-lg uppercase tracking-widest text-[#A0A0A0] mb-6 pb-4 border-b border-white/[0.04]">
                Transaction Summary
              </h2>
              
              <div className="space-y-4 font-mono text-sm text-[#888]">
                <div className="flex justify-between">
                  <span>Gross Allocation</span>
                  <span className="text-white">£{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Handling & Logistics</span>
                  <span className="text-white">Calculated at next step</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.04] flex justify-between items-end">
                <span className="font-body text-[10px] uppercase tracking-widest text-[#666]">Net Total</span>
                <span className="font-display text-3xl text-[#D4AF37]">£{subtotal.toFixed(2)}</span>
              </div>

              <Link href="/checkout" className="mt-10 w-full flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#EAD07B] text-[#0B0B0B] py-4 font-body text-[10px] uppercase tracking-[0.2em] font-bold transition-colors">
                Proceed to Checkout <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}