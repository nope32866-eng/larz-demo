"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Package, CheckCircle2, Search } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import { OrderStatus } from "@/types/store";

const STEPS: OrderStatus[] = [
  "Confirmed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";
  const { orders, getOrderById, hydrated } = useStore();
  const [queryId, setQueryId] = useState(initialId);
  const [activeId, setActiveId] = useState(initialId);

  const foundOrder = hydrated && activeId ? getOrderById(activeId) : undefined;
  const activeStepIdx = foundOrder
    ? Math.max(0, STEPS.indexOf(foundOrder.status))
    : 0;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveId(queryId.trim());
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F651D]">
          Order Concierge
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
          Track Your Order
        </h1>
      </div>

      <form
        onSubmit={handleTrack}
        className="mx-auto flex max-w-lg gap-2 mb-6"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7563]" />
          <input
            type="text"
            value={queryId}
            onChange={(e) => setQueryId(e.target.value)}
            placeholder="Enter Order ID (e.g. LRZ-2027-1042)"
            className="w-full rounded border border-[#C99838]/50 bg-white pl-9 pr-3 py-2.5 text-sm focus:border-[#B8862F] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="gold-gradient-btn rounded px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
        >
          Track
        </button>
      </form>

      {/* Quick sample order IDs */}
      {hydrated && orders.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2 text-xs text-[#6B5344]">
          <span>Recent orders:</span>
          {orders.slice(0, 3).map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                setQueryId(o.id);
                setActiveId(o.id);
              }}
              className="rounded border border-[#C99838]/40 bg-[#FFFDF9] px-2.5 py-1 font-mono text-[11px] text-[#8F651D] hover:bg-[#F4ECD8]"
            >
              {o.id}
            </button>
          ))}
        </div>
      )}

      {activeId && !foundOrder && hydrated && (
        <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-8 text-center text-sm text-[#6B5344]">
          No order found with ID <strong>{activeId}</strong>. Please check your
          Order ID or select one of the recent demo orders above.
        </div>
      )}

      {foundOrder && (
        <div className="rounded-lg border border-[#C99838]/40 bg-[#FFFDF9] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4ECD8] pb-4">
            <div>
              <p className="text-xs text-[#6B5344]">Order Reference</p>
              <p className="font-mono text-lg font-semibold text-[#3D2B1F]">
                {foundOrder.id}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#6B5344]">Estimated Delivery</p>
              <p className="text-sm font-semibold text-[#8F651D]">
                {foundOrder.estimatedDelivery}
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 py-2">
            {STEPS.map((step, i) => {
              const done = i <= activeStepIdx;
              return (
                <div
                  key={step}
                  className={`flex flex-col items-center text-center p-2 rounded ${
                    done ? "text-[#3D2B1F]" : "text-[#8C7563] opacity-60"
                  }`}
                >
                  <div
                    className={`mb-2 flex h-9 w-9 items-center justify-center rounded-full border ${
                      done
                        ? "border-[#B8862F] bg-[#B8862F] text-white"
                        : "border-[#C99838]/40 bg-white"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Package className="h-4 w-4" />
                    )}
                  </div>
                  <span className="text-[11px] font-semibold">{step}</span>
                </div>
              );
            })}
          </div>

          {/* Items */}
          <div className="border-t border-[#F4ECD8] pt-4 space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#3D2B1F]">
              Items in this Shipment
            </h3>
            {foundOrder.items.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-11 rounded object-cover border border-[#C99838]/30"
                  />
                  <div>
                    <p className="font-semibold text-[#3D2B1F]">{item.name}</p>
                    <p className="text-[#6B5344]">
                      Size: {item.size} • Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-[#3D2B1F]">
                  {formatINR(item.price * item.quantity)}
                </span>
              </div>
            ))}
            <div className="flex justify-between border-t border-[#C99838]/25 pt-3 text-sm font-semibold text-[#3D2B1F]">
              <span>Order Total</span>
              <span>{formatINR(foundOrder.total)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="py-16 text-center text-sm text-[#6B5344]">
          Loading order tracker...
        </div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
