"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { Loader2, ShieldCheck, CreditCard } from "lucide-react";
import { cartService } from "@/src/services/cart.service";
import { getOrCreateGuestId } from "@/src/lib/api-client";
import { CartItem } from "@/src/types/product";

export default function CheckoutPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [processingPayment, setProcessingPayment] = useState<boolean>(false);

  // Customer Shipping State Matrix for UK Market
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    postalCode: "",
  });

  // ── 1. Initialize Pipeline State ──────────────────────────────────────────
  useEffect(() => {
    const loadCheckoutData = async () => {
      try {
        const items = await cartService.fetchCart();
        if (items.length === 0) {
          router.push("/cart");
          return;
        }
        setCartItems(items.filter((i) => i.quantity > 0));
      } catch (error) {
        console.error("Checkout matrix sync breakage:", error);
      } finally {
        setLoading(false);
      }
    };
    loadCheckoutData();
  }, [router]);

  // ── 2. Entrance Animation Sequence ─────────────────────────────────────────
  useEffect(() => {
    if (loading) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".animate-checkout-node",
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power4.out", stagger: 0.06 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [loading]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.currentPrice * item.quantity, 0);

  // ── 3. Razorpay Gate Integration Flow ──────────────────────────────────────
  const initiatePaymentSequence = async (e: React.FormEvent) => {
    e.preventDefault();
    if (processingPayment) return;

    try {
      setProcessingPayment(true);
      const guestTrackingId = getOrCreateGuestId();

      // Load Razorpay dynamic core script safely onto window node
      const loadScript = () => {
        return new Promise((resolve) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve(true);
          script.onerror = () => resolve(false);
          document.body.appendChild(script);
        });
      };

      const res = await loadScript();
      if (!res) {
        alert("Razorpay hardware gateway failed to load. Check connectivity node.");
        setProcessingPayment(false);
        return;
      }

      // Order payload to transition tracking node to dynamic state on Spring Boot
      // Note: Ideally your Spring boot creates an order entity and returns an internal order id first.
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_SPCu5m9GJKMWfF",
        amount: totalPrice * 100, // Amount conversion mapping to base subunit pennies
        currency: "GBP", // Styled directly for UK allocation duties
        name: "PAS Premium Operations",
        description: "Secure Automotive Hardware Allocation",
        image: "/favicon.ico",
        handler: async function (response: any) {
          // Trigger clear cart allocation sequence dynamically on successful verify
          await cartService.clearCart();
          router.push("/order-success");
        },
        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.phone,
        },
        notes: {
          guest_tracking_id: guestTrackingId,
          postal_code: formData.postalCode,
        },
        theme: {
          color: "#0B0B0B", // Pure luxury charcoal backdrop syncing
        },
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Gateway authorization fault:", error);
    } finally {
      setProcessingPayment(false);
    }
  };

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
        
        {/* Title Block */}
        <div className="animate-checkout-node border-b border-white/[0.05] pb-6 mb-12">
          <span className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-[#D4AF37]">Secure Acquisition Gateway</span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8F6F2] md:text-4xl">
            Finalize Allocation Parameters
          </h1>
        </div>

        <form onSubmit={initiatePaymentSequence} className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Shipping Configuration Address Matrix */}
          <div className="lg:col-span-7 space-y-8">
            <div className="animate-checkout-node bg-[#0D0D0D] border border-white/[0.04] p-8">
              <h2 className="font-display text-[12px] font-bold uppercase tracking-[0.25em] text-[#E8E8E8] mb-6">
                1. Delivery Destination Node
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">First Name</label>
                  <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide focus:outline-none transition-colors" />
                </div>
                <div>
                  <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Last Name</label>
                  <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide focus:outline-none transition-colors" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Email Address</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide focus:outline-none transition-colors" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Contact Telephone</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide focus:outline-none transition-colors" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">UK Shipping Address Line 1</label>
                  <input required type="text" name="addressLine1" value={formData.addressLine1} onChange={handleInputChange} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide focus:outline-none transition-colors" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Address Line 2 (Optional)</label>
                  <input type="text" name="addressLine2" value={formData.addressLine2} onChange={handleInputChange} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide focus:outline-none transition-colors" />
                </div>
                <div>
                  <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Town/City</label>
                  <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs tracking-wide focus:outline-none transition-colors" />
                </div>
                <div>
                  <label className="block font-body text-[9px] uppercase tracking-widest text-[#5C5C5C] mb-2">Postal Code</label>
                  <input required type="text" name="postalCode" value={formData.postalCode} onChange={handleInputChange} className="w-full bg-[#141414] border border-white/[0.06] focus:border-[#D4AF37]/50 h-11 px-4 text-xs font-mono tracking-widest focus:outline-none transition-colors" />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Operational Verification Summary Ledger */}
          <div className="lg:col-span-5 space-y-4 sticky top-36">
            <div className="animate-checkout-node bg-[#0D0D0D] border border-white/[0.04] p-8">
              <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-[#F8F6F2]/50 mb-6">
                2. Allocation Statement
              </h2>

              <div className="max-h-40 overflow-y-auto space-y-4 border-b border-white/[0.04] pb-6 mb-6 custom-scrollbar">
                {cartItems.map((item) => (
                  <div key={item.cartItemId} className="flex justify-between text-xs font-body">
                    <div>
                      <p className="font-display text-[#E8E8E8] line-clamp-1">{item.productName}</p>
                      <p className="text-[10px] text-[#5C5C5C] mt-0.5">Qty: {item.quantity} &bull; Size: {item.size}</p>
                    </div>
                    <span className="font-mono text-[#B0B0B0]">£{(item.currentPrice * item.quantity).toLocaleString("en-GB")}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-baseline mb-8">
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8E8E8]">
                  Total Allocation Asset Charge
                </span>
                <span className="font-display text-2xl font-bold tracking-tight text-[#D4AF37]">
                  £{totalPrice.toLocaleString("en-GB")}
                </span>
              </div>

              {/* Execution Request Trigger Button */}
              <button
                type="submit"
                disabled={processingPayment}
                className="w-full bg-[#D4AF37] hover:bg-[#EAD07B] disabled:bg-[#222222] disabled:text-[#555555] disabled:cursor-not-allowed text-[#0B0B0B] py-4 font-display text-[11px] font-bold uppercase tracking-[0.25em] transition-colors duration-400 flex items-center justify-center gap-2 shadow-xl"
                style={{ cursor: "pointer" }}
              >
                {processingPayment ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" />
                    <span>Authorize Gateway Payment</span>
                  </>
                )}
              </button>

              <div className="mt-6 pt-6 border-t border-white/[0.03] flex items-center justify-center gap-2 text-[#4A4A4A]">
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]/60" />
                <span className="font-body text-[9px] uppercase tracking-[0.15em]">Fully Encrypted Banking Layer Node</span>
              </div>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
}