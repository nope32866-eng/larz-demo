"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IndianRupee, Package, ShoppingBag, Users } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatINR } from "@/lib/format";

export default function AdminDemoPage() {
  const { orders, hydrated } = useStore();
  const [tab, setTab] = useState<"orders" | "products">("orders");

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const lowStockCount = PRODUCTS.filter(
    (p) => p.stockStatus === "Low Stock"
  ).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C99838]/30 pb-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F651D]">
            Atelier Operations (Mock Data Only)
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
            LARZ Admin Demo
          </h1>
        </div>
        <Link
          href="/shop"
          className="rounded border border-[#B8862F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#8F651D] hover:bg-[#B8862F] hover:text-white transition-colors"
        >
          View Storefront →
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Demo Revenue",
            value: hydrated ? formatINR(totalRevenue) : "₹0",
            icon: IndianRupee,
          },
          {
            label: "Total Orders",
            value: hydrated ? String(orders.length) : "0",
            icon: Package,
          },
          {
            label: "Active Catalog",
            value: `${PRODUCTS.length} Styles`,
            icon: ShoppingBag,
          },
          {
            label: "Low Stock Alerts",
            value: `${lowStockCount} Items`,
            icon: Users,
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-5 shadow-sm flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-[#6B5344]">{card.label}</p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#3D2B1F]">
                {card.value}
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FBF6E9] border border-[#C99838]/50 text-[#B8862F]">
              <card.icon className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#C99838]/30">
        <button
          type="button"
          onClick={() => setTab("orders")}
          className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
            tab === "orders"
              ? "border-[#B8862F] text-[#3D2B1F]"
              : "border-transparent text-[#6B5344]"
          }`}
        >
          Orders List ({hydrated ? orders.length : 0})
        </button>
        <button
          type="button"
          onClick={() => setTab("products")}
          className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors ${
            tab === "products"
              ? "border-[#B8862F] text-[#3D2B1F]"
              : "border-transparent text-[#6B5344]"
          }`}
        >
          Product Catalog ({PRODUCTS.length})
        </button>
      </div>

      {tab === "orders" ? (
        <div className="overflow-x-auto rounded-lg border border-[#C99838]/30 bg-[#FFFDF9]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#C99838]/30 bg-[#FBF6E9] text-[#8F651D] uppercase">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Items</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4ECD8]">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-[#FBF6E9]/60">
                  <td className="px-4 py-3 font-mono font-semibold">
                    <Link
                      href={`/track-order?id=${encodeURIComponent(o.id)}`}
                      className="text-[#8F651D] hover:underline"
                    >
                      {o.id}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{o.address.fullName}</td>
                  <td className="px-4 py-3">{o.address.city}</td>
                  <td className="px-4 py-3">{o.items.length}</td>
                  <td className="px-4 py-3 uppercase">{o.paymentMethod}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-[#FBF6E9] border border-[#C99838]/50 px-2.5 py-0.5 text-[11px] font-semibold text-[#8F651D]">
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {formatINR(o.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-[#C99838]/30 bg-[#FFFDF9]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#C99838]/30 bg-[#FBF6E9] text-[#8F651D] uppercase">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Fabric</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3 text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4ECD8]">
              {PRODUCTS.map((p) => (
                <tr key={p.id} className="hover:bg-[#FBF6E9]/60">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href={`/product/${p.slug}`}
                      className="hover:text-[#B8862F]"
                    >
                      {p.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{p.category}</td>
                  <td className="px-4 py-3">{p.fabric}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        p.stockStatus === "In Stock"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-800"
                      }`}
                    >
                      {p.stockStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3">{p.rating.toFixed(1)} ★</td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {formatINR(p.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
