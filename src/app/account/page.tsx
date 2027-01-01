"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, LogOut, Package } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

export default function AccountPage() {
  const { hydrated, user, login, logout, orders } = useStore();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  if (!hydrated) {
    return (
      <div className="py-16 text-center text-sm text-[#6B5344]">
        Loading account...
      </div>
    );
  }

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    login(email, mode === "signup" ? name : undefined);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {!user ? (
        <div className="mx-auto max-w-md rounded-xl border border-[#C99838]/40 bg-[#FFFDF9] p-8 shadow-sm">
          <div className="text-center mb-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C99838] bg-[#FBF6E9] text-[#B8862F]">
              <User className="h-5 w-5" />
            </div>
            <h1 className="font-serif text-3xl font-semibold text-[#3D2B1F]">
              {mode === "login" ? "Welcome Back" : "Create Demo Account"}
            </h1>
            <p className="mt-1 text-xs text-[#6B5344]">
              Local demo authentication — stored only in your browser.
            </p>
          </div>

          <div className="mb-5 grid grid-cols-2 rounded border border-[#C99838]/40 bg-[#FBF6E9] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`rounded py-2 transition-colors ${
                mode === "login"
                  ? "bg-[#3D2B1F] text-[#FBF6E9]"
                  : "text-[#6B5344]"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`rounded py-2 transition-colors ${
                mode === "signup"
                  ? "bg-[#3D2B1F] text-[#FBF6E9]"
                  : "text-[#6B5344]"
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-medium text-[#4A351D] mb-1">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aisha Khan"
                  className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2.5 text-sm focus:border-[#B8862F] focus:outline-none"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-[#4A351D] mb-1">
                Email Address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aisha@example.com"
                className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2.5 text-sm focus:border-[#B8862F] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4A351D] mb-1">
                Password (Demo)
              </label>
              <input
                required
                type="password"
                defaultValue="demo1234"
                className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2.5 text-sm focus:border-[#B8862F] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="gold-gradient-btn w-full rounded-sm py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F]"
            >
              {mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#C99838]/40 bg-[#FFFDF9] p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F651D]">
                LARZ Member Profile
              </p>
              <h1 className="mt-1 font-serif text-3xl font-semibold text-[#3D2B1F]">
                Hello, {user.name}
              </h1>
              <p className="text-xs text-[#6B5344]">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded border border-[#B8862F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#8F651D] hover:bg-[#B8862F] hover:text-white transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>

          {/* My Orders */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#3D2B1F] mb-4 flex items-center gap-2">
              <Package className="h-5 w-5 text-[#B8862F]" />
              My Orders ({orders.length})
            </h2>
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4ECD8] pb-3 text-xs">
                    <div>
                      <span className="font-mono font-semibold text-[#3D2B1F]">
                        {order.id}
                      </span>
                      <span className="ml-3 text-[#6B5344]">
                        {new Date(order.createdAt).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#FBF6E9] border border-[#C99838]/50 px-3 py-0.5 font-semibold text-[#8F651D]">
                        {order.status}
                      </span>
                      <Link
                        href={`/track-order?id=${encodeURIComponent(order.id)}`}
                        className="font-semibold text-[#B8862F] hover:underline"
                      >
                        Track →
                      </Link>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <p className="text-[#4A351D]">
                      {order.items.map((i) => `${i.name} (×${i.quantity})`).join(", ")}
                    </p>
                    <p className="text-sm font-semibold text-[#3D2B1F]">
                      {formatINR(order.total)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
