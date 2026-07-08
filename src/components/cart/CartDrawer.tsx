"use client";
import { useCart } from "@/src/context/CartContext";
import { cartService } from "@/src/services/cart.service";
import { X } from "lucide-react";
import Link from "next/link";

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, totalPrice } = useCart();

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity ${
        isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="absolute inset-0 bg-black/60" onClick={closeDrawer} />
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-sm bg-[#0B0B0B] border-l border-white/[0.06] transition-transform duration-300 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-white/[0.06]">
          <h2 className="text-white font-display">Your Cart ({items.length})</h2>
          <button onClick={closeDrawer}><X className="w-5 h-5 text-white" /></button>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto max-h-[70vh]">
          {items.map((item) => (
            <div key={item.cartItemId} className="flex gap-4">
              <img src={item.imageUrl} className="w-16 h-16 object-cover" />
              <div className="flex-1">
                <p className="text-white text-sm">{item.productName}</p>
                <p className="text-[#888] text-xs">Qty: {item.quantity} × £{item.currentPrice}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-white/[0.06]">
          <div className="flex justify-between text-white mb-4">
            <span>Total</span>
            <span>£{totalPrice.toFixed(2)}</span>
          </div>
          <Link href="/cart" onClick={closeDrawer} className="block text-center bg-[#D4AF37] py-3 text-black font-bold">
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
}