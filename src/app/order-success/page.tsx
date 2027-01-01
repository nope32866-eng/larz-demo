"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") || "";
  const { getOrderById, hydrated } = useStore();
  const order = hydrated && orderId ? getOrderById(orderId) : undefined;

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <div className="rounded-xl border border-[#C99838]/40 bg-[#FFFDF9] p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F651D]">
          Demo Order Confirmed
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
          Thank You for Choosing LARZ
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#6B5344]">
          Your demo order has been recorded locally. No real charge was made.
        </p>

        {order ? (
          <div className="mt-6 rounded-lg border border-[#C99838]/30 bg-[#FBF6E9] p-5 text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-[#6B5344]">Order ID</span>
              <span className="font-mono font-semibold text-[#3D2B1F]">
                {order.id}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B5344]">Estimated Delivery</span>
              <span className="font-semibold text-[#3D2B1F]">
                {order.estimatedDelivery}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B5344]">Delivering To</span>
              <span className="font-medium text-[#3D2B1F]">
                {order.address.fullName}, {order.address.city}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#C99838]/25 pt-2 text-sm font-semibold text-[#3D2B1F]">
              <span>Total Paid (Demo)</span>
              <span>{formatINR(order.total)}</span>
            </div>
          </div>
        ) : (
          orderId && (
            <p className="mt-4 text-xs text-[#6B5344]">
              Order Reference: <strong>{orderId}</strong>
            </p>
          )
        )}

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href={
              order
                ? `/track-order?id=${encodeURIComponent(order.id)}`
                : "/track-order"
            }
            className="gold-gradient-btn inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
          >
            <Package className="h-4 w-4" />
            Track Order
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#B8862F] bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#8F651D] hover:bg-[#F4ECD8]"
          >
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="py-16 text-center text-sm text-[#6B5344]">
          Loading order confirmation...
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
