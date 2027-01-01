"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, Trash2, ShoppingBag, Tag, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

export default function CartPage() {
  const {
    hydrated,
    cart,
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

  const shippingFee = subtotal >= 1999 || subtotal === 0 ? 0 : 99;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(codeInput);
    setCouponMsg(res);
    if (res.ok) setCodeInput("");
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B5344]">
        Loading your shopping bag...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-[#C99838]/30 pb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F651D]">
          LARZ Fashion World
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
          Shopping Bag
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#B8862F] mb-3" />
          <h2 className="font-serif text-2xl text-[#3D2B1F]">
            Your shopping bag is empty
          </h2>
          <p className="mt-2 text-xs text-[#6B5344]">
            Add modest ethnic or casual styles to your bag to continue.
          </p>
          <Link
            href="/shop"
            className="gold-gradient-btn mt-6 inline-block rounded px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.colour}`}
                className="flex gap-4 rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-4 shadow-sm"
              >
                <Link
                  href={`/product/${item.slug}`}
                  className="h-28 w-22 shrink-0 overflow-hidden rounded border border-[#C99838]/30 bg-[#FBF6E9]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-serif text-lg font-semibold text-[#3D2B1F] hover:text-[#B8862F]"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-[#6B5344]">
                        Size: <strong>{item.size}</strong> • Colour:{" "}
                        {item.colour}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        removeFromCart(item.productId, item.size, item.colour)
                      }
                      aria-label="Remove item"
                      className="text-[#8C7563] hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded border border-[#C99838]/50 bg-[#FBF6E9]">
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
                        className="px-2.5 py-1.5 hover:bg-[#F4ECD8]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold">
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
                        className="px-2.5 py-1.5 hover:bg-[#F4ECD8]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-[#3D2B1F]">
                        {formatINR(item.price * item.quantity)}
                      </p>
                      <p className="text-[11px] text-[#8C7563] line-through">
                        {formatINR(item.originalPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="rounded-lg border border-[#C99838]/40 bg-[#FFFDF9] p-6 h-fit shadow-sm space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#3D2B1F]">
              Order Summary
            </h2>

            {/* Coupon */}
            {couponCode ? (
              <div className="flex items-center justify-between rounded border border-[#B8862F]/50 bg-[#FBF6E9] px-3 py-2 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-[#8F651D]">
                  <Tag className="h-3.5 w-3.5" />
                  {couponCode} (10% OFF)
                </span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-red-700 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-2">
                <label className="block text-xs font-medium text-[#6B5344]">
                  Have a promo code? Try <strong>LARZ10</strong>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="LARZ10"
                    className="flex-1 rounded border border-[#C99838]/50 bg-[#FBF6E9] px-3 py-2 text-xs focus:border-[#B8862F] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded border border-[#B8862F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#8F651D] hover:bg-[#B8862F] hover:text-white transition-colors"
                  >
                    Apply
                  </button>
                </div>
              </form>
            )}
            {couponMsg && (
              <p
                className={`text-xs ${
                  couponMsg.ok ? "text-emerald-700" : "text-red-700"
                }`}
              >
                {couponMsg.message}
              </p>
            )}

            <div className="space-y-2 border-t border-[#F4ECD8] pt-4 text-xs">
              <div className="flex justify-between text-[#6B5344]">
                <span>Bag Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Promo Discount ({couponCode})</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B5344]">
                <span>Standard Shipping</span>
                <span>{shippingFee === 0 ? "FREE" : formatINR(shippingFee)}</span>
              </div>
              <div className="flex justify-between border-t border-[#C99838]/30 pt-3 text-base font-semibold text-[#3D2B1F]">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="gold-gradient-btn flex w-full items-center justify-center gap-2 rounded-sm py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F]"
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
