"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/src/context/CartContext";

export default function FloatingCartButton() {
  const { totalCount } = useCart();
  const [mounted, setMounted] = useState(false);

  // Portal needs document.body, which only exists client-side after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || totalCount === 0) return null;

  return createPortal(
    <Link
      href="/cart"
      aria-label={`View cart, ${totalCount} items`}
      className="fixed bottom-6 right-6 z-[9999] flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#0B0B0B] px-5 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-105 hover:border-[#D4AF37]"
    >
      <span className="relative flex items-center justify-center">
        <ShoppingBag className="h-5 w-5 text-[#D4AF37]" />
        <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#D4AF37] font-mono text-[9px] font-bold text-[#0B0B0B]">
          {totalCount}
        </span>
      </span>
      <span className="font-body text-[10px] uppercase tracking-widest text-[#F8F6F2]">
        View Cart
      </span>
    </Link>,
    document.body
  );
}