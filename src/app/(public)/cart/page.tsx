"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Loader2 } from "lucide-react";
import { cartService } from "@/src/services/cart.service";
import { CartItem } from "@/src/types/product";
import { IMAGE_BASE_URL } from "@/src/lib/api-client";

export default function CartPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [pendingCalls, setPendingCalls] = useState<Record<number, boolean>>({});

  // ── 1. Load Live Cart Allocation Metrics ───────────────────────────────────
  const loadCart = async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const items = await cartService.fetchCart();
      // Filter out zero quantities just like Angular service did
      setCartItems(items.filter((i) => i.quantity > 0));
    } catch (error) {
      console.error("Failed to query operational cart metrics:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart(true);
  }, []);

  // ── 2. Entrance Animation Sequence ─────────────────────────────────────────
  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".animate-cart-fade",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power4.out", stagger: 0.08 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [loading]);

  // ── 3. Increment Quantity (Optimistic Guard Pattern) ───────────────────────
  const handleIncrement = async (item: CartItem) => {
    if (item.quantity >= item.stockAvailable) return;
    if (pendingCalls[item.variantId]) return; // Race condition preventer

    // Set lock
    setPendingCalls((prev) => ({ ...prev, [item.variantId]: true }));
    
    // Optimistic Update immediately
    const originalState = [...cartItems];
    setCartItems((prev) =>
      prev.map((i) => (i.variantId === item.variantId ? { ...i, quantity: i.quantity + 1 } : i))
    );

    try {
      await cartService.incrementItem(item.cartItemId);
      // Unlock lock smoothly
      setPendingCalls((prev) => ({ ...prev, [item.variantId]: false }));
    } catch (error) {
      console.error("Increment synchronization failure:", error);
      setCartItems(originalState); // Revert back on error
      setPendingCalls((prev) => ({ ...prev, [item.variantId]: false }));
    }
  };

  // ── 4. Decrement Quantity (Optimistic Removal Logic) ───────────────────────
  const handleDecrement = async (item: CartItem) => {
    if (pendingCalls[item.variantId]) return;

    setPendingCalls((prev) => ({ ...prev, [item.variantId]: true }));
    const originalState = [...cartItems];

    if (item.quantity <= 1) {
      // Optimistic layout wipe immediately
      setCartItems((prev) => prev.filter((i) => i.variantId !== item.variantId));
    } else {
      // Muted numerical change
      setCartItems((prev) =>
        prev.map((i) => (i.variantId === item.variantId ? { ...i, quantity: i.quantity - 1 } : i))
      );
    }

    try {
      await cartService.decrementItem(item.cartItemId);
      setPendingCalls((prev) => ({ ...prev, [item.variantId]: false }));
    } catch (error) {
      console.error("Decrement sync layout broken:", error);
      setCartItems(originalState);
      setPendingCalls((prev) => ({ ...prev, [item.variantId]: false }));
    }
  };

  // ── 5. Explicit Item Wipe ──────────────────────────────────────────────────
  const handleRemoveItem = async (cartItemId: number) => {
    const originalState = [...cartItems];
    setCartItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));

    try {
      await cartService.removeItem(cartItemId);
    } catch (error) {
      console.error("Explicit removal parameter failure:", error);
      setCartItems(originalState);
    }
  };

  // Getters computed cleanly
  const totalPrice = cartItems.reduce((sum, item) => sum + item.currentPrice * item.quantity, 0);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0B0B] text-[#D4AF37]">
        <Loader2 className="h-8 w-8 animate-spin" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0B0B0B] text-[#F8F6F2] pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="animate-cart-fade border-b border-white/[0.05] pb-6 mb-12">
          <span className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">PAS Allocation</span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8F6F2] md:text-4xl">
            Selected Hardware Repository
          </h1>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Matrix Layout Grid */
          <div className="animate-cart-fade flex flex-col items-center justify-center py-20 border border-white/[0.03] bg-[#0D0D0D] p-8 text-center">
            <ShoppingBag className="h-10 w-10 text-[#2C2C2C] mb-6" strokeWidth={1.25} />
            <h2 className="font-display text-[14px] font-medium uppercase tracking-[0.2em] text-[#E8E8E8] mb-2">
              No Assets Configured
            </h2>
            <p className="max-w-xs font-body text-[12px] leading-[1.8] text-[#5C5C5C] mb-8">
              Your digital allocation pipeline is currently vacant. Explore premium parts catalog to populate nodes.
            </p>
            <Link href="/" className="btn-ghost text-[10px] font-bold tracking-widest uppercase py-3 px-6">
              Return to Component Matrix
            </Link>
          </div>
        ) : (
          /* Main Core Columns Arch */
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            
            {/* LEFT SIDE: Items Stream Matrix */}
            <div className="lg:col-span-8 space-y-4">
              {cartItems.map((item) => {
                const imgPath = item.imageUrl
                  ? `${IMAGE_BASE_URL}${item.imageUrl}`
                  : "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=300";

                return (
                  <div
                    key={item.cartItemId}
                    className="animate-cart-fade group relative flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-[#0D0D0D] border border-white/[0.04] transition-all duration-400 hover:border-[#D4AF37]/15"
                  >
                    {/* Component Info Box */}
                    <div className="flex gap-6 items-center">
                      <div className="h-20 w-24 bg-[#141414] border border-white/[0.04] overflow-hidden flex-shrink-0">
                        <img src={imgPath} alt={item.productName} className="h-full w-full object-cover filter brightness-90" />
                      </div>
                      <div>
                        <h3 className="font-display text-[14px] font-bold tracking-wide text-[#F8F6F2] line-clamp-1">
                          {item.productName}
                        </h3>
                        <p className="mt-1 font-body text-[11px] text-[#5C5C5C] uppercase tracking-wider">
                          Spec: <span className="text-[#888888] font-mono">{item.size}</span>
                        </p>
                        <p className="mt-2 block sm:hidden font-display text-[13px] font-medium text-[#D4AF37]">
                          £{(item.currentPrice * item.quantity).toLocaleString("en-GB")}
                        </p>
                      </div>
                    </div>

                    {/* Counter Modules + Action Trigger Hooks */}
                    <div className="mt-6 sm:mt-0 flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto border-t sm:border-none border-white/[0.03] pt-4 sm:pt-0">
                      
                      {/* Counter Operations Block */}
                      <div className="flex items-center bg-[#141414] border border-white/[0.06] h-9">
                        <button
                          onClick={() => handleDecrement(item)}
                          className="h-full px-3 text-[#5C5C5C] hover:text-[#D4AF37] transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-[12px] font-mono font-medium text-[#E8E8E8] min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleIncrement(item)}
                          disabled={item.quantity >= item.stockAvailable}
                          className="h-full px-3 text-[#5C5C5C] hover:text-[#D4AF37] disabled:text-[#222222] transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Explicit Dynamic Pricing Display */}
                      <span className="hidden sm:block font-display text-[13px] font-medium text-[#D4AF37] min-w-[80px] text-right">
                        £{(item.currentPrice * item.quantity).toLocaleString("en-GB")}
                      </span>

                      {/* Trash Removal Action Node */}
                      <button
                        onClick={() => handleRemoveItem(item.cartItemId)}
                        className="text-[#3E3E3E] hover:text-[#ef4444] transition-colors p-1"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT SIDE: Financial Specification Checkouts Block */}
            <div className="lg:col-span-4 animate-cart-fade bg-[#0D0D0D] border border-white/[0.04] p-8 sticky top-36">
              <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-[#F8F6F2]/50 mb-6">
                Allocation Ledger Total
              </h2>

              <div className="space-y-4 font-body text-[13px] border-b border-white/[0.04] pb-6 mb-6">
                <div className="flex justify-between">
                  <span className="text-[#666666]">Base Net Allocation</span>
                  <span className="text-[#B0B0B0] font-mono">£{totalPrice.toLocaleString("en-GB")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666666]">Global Secure Logistics</span>
                  <span className="text-[#D4AF37] text-[11px] uppercase tracking-widest font-semibold">Complimentary</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline mb-8">
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8E8E8]">
                  Aggregate Due
                </span>
                <span className="font-display text-2xl font-bold tracking-tight text-[#D4AF37]">
                  £{totalPrice.toLocaleString("en-GB")}
                </span>
              </div>

              {/* Secure Checkout Action Bridge */}
              <button
                onClick={() => router.push("/checkout")}
                className="w-full bg-[#D4AF37] hover:bg-[#EAD07B] text-[#0B0B0B] py-4 font-display text-[11px] font-bold uppercase tracking-[0.25em] transition-colors duration-400 flex items-center justify-center gap-2 group"
                style={{ cursor: "pointer" }}
              >
                <span>Initiate Secure Checkout</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <p className="mt-4 text-center font-body text-[9px] uppercase tracking-[0.15em] text-[#4A4A4A]">
                UK Local Duties Accounted For At Extraction
              </p>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}