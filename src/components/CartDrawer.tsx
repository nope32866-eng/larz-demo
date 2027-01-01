"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, Tag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    couponCode,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [codeInput, setCodeInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(codeInput);
    setCouponMsg(res);
    if (res.ok) setCodeInput("");
  };

  const total = Math.max(0, subtotal - discountAmount);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#3D2B1F]/45 backdrop-blur-[2px] transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFFDF9] shadow-2xl border-l border-[#C99838]/40">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C99838]/30 px-5 py-4 bg-[#FBF6E9]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B8862F]" />
            <h2 className="font-serif text-xl font-semibold text-[#3D2B1F]">
              Your Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="rounded-full p-1.5 text-[#6B5344] hover:bg-[#F4ECD8] hover:text-[#3D2B1F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FBF6E9] border border-[#C99838]/40">
                <ShoppingBag className="h-7 w-7 text-[#B8862F]" />
              </div>
              <p className="font-serif text-2xl text-[#3D2B1F] mb-2">
                Your bag is empty
              </p>
              <p className="text-xs text-[#6B5344] max-w-xs mb-6">
                Explore our modest kurtis, bridal lehengas, and everyday
                essentials to begin your drape.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="gold-gradient-btn rounded px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#F4ECD8]">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.size}-${item.colour}`}
                  className="flex gap-4 py-4"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded border border-[#C99838]/30 bg-[#FBF6E9]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif text-base font-semibold leading-tight text-[#3D2B1F] hover:text-[#B8862F]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(
                              item.productId,
                              item.size,
                              item.colour
                            )
                          }
                          aria-label="Remove item"
                          className="text-[#8C7563] hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-[11px] text-[#6B5344]">
                        Size: <span className="font-medium">{item.size}</span> •{" "}
                        {item.colour}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded border border-[#C99838]/40 bg-[#FBF6E9]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.colour,
                              item.quantity - 1
                            )
                          }
                          className="px-2 py-1 text-[#3D2B1F] hover:bg-[#F4ECD8]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.colour,
                              item.quantity + 1
                            )
                          }
                          className="px-2 py-1 text-[#3D2B1F] hover:bg-[#F4ECD8]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#3D2B1F]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="border-t border-[#C99838]/30 bg-[#FBF6E9] px-5 py-4 space-y-3">
            {/* Coupon */}
            {couponCode ? (
              <div className="flex items-center justify-between rounded border border-[#B8862F]/40 bg-white px-3 py-2 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-[#8F651D]">
                  <Tag className="h-3.5 w-3.5" />
                  Code <strong>{couponCode}</strong> applied (-10%)
                </span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-[11px] text-red-700 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Promo code (try LARZ10)"
                  className="flex-1 rounded border border-[#C99838]/40 bg-white px-3 py-1.5 text-xs text-[#3D2B1F] focus:border-[#B8862F] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded border border-[#B8862F] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#8F651D] hover:bg-[#B8862F] hover:text-white transition-colors"
                >
                  Apply
                </button>
              </form>
            )}
            {couponMsg && (
              <p
                className={`text-[11px] ${
                  couponMsg.ok ? "text-emerald-700" : "text-red-700"
                }`}
              >
                {couponMsg.message}
              </p>
            )}

            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#6B5344]">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Discount ({couponCode})</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-semibold text-[#3D2B1F] pt-1 border-t border-[#C99838]/25">
                <span>Estimated Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Link
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center rounded border border-[#B8862F] bg-white py-2.5 text-xs font-semibold uppercase tracking-wider text-[#8F651D] hover:bg-[#F4ECD8] transition-colors"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="gold-gradient-btn flex items-center justify-center rounded py-2.5 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
              >
                Checkout →
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
