"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldAlert, Truck, CreditCard, Smartphone, Banknote } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import { DeliveryOption, PaymentMethod } from "@/types/store";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    hydrated,
    cart,
    subtotal,
    discountAmount,
    couponCode,
    user,
    placeOrder,
  } = useStore();

  const [fullName, setFullName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(user?.email || "");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [deliveryOption, setDeliveryOption] =
    useState<DeliveryOption>("standard");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center text-sm text-[#6B5344]">
        Preparing checkout...
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-serif text-3xl text-[#3D2B1F]">
          Your bag is empty
        </h1>
        <p className="mt-2 text-xs text-[#6B5344]">
          Add items to your bag before checking out.
        </p>
        <Link
          href="/shop"
          className="gold-gradient-btn mt-6 inline-block rounded px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  const shippingFee =
    deliveryOption === "express" ? 199 : subtotal >= 1999 ? 0 : 99;
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder({
      address: {
        fullName,
        phone,
        email,
        street,
        city,
        state: stateName,
        pincode,
      },
      deliveryOption,
      paymentMethod,
    });
    router.push(`/order-success?id=${encodeURIComponent(order.id)}`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#C99838]/30 pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F651D]">
            LARZ Fashion World
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
            Checkout
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded border border-[#B8862F]/50 bg-[#FFFDF9] px-3 py-1.5 text-xs font-medium text-[#8F651D]">
          <ShieldAlert className="h-4 w-4" />
          Demo store - no real orders
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left: Address, Delivery, Mock Payment */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address */}
          <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#3D2B1F]">
              1. Shipping Address
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#4A351D] mb-1">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aisha Khan"
                  className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A351D] mb-1">
                  Mobile Number *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#4A351D] mb-1">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#4A351D] mb-1">
                  Street Address / Flat / Landmark *
                </label>
                <input
                  required
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="42 Banjara Hills, Road No. 12"
                  className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A351D] mb-1">
                  City *
                </label>
                <input
                  required
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Hyderabad"
                  className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#4A351D] mb-1">
                    State *
                  </label>
                  <input
                    required
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="Telangana"
                    className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#4A351D] mb-1">
                    PIN Code *
                  </label>
                  <input
                    required
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="500034"
                    className="w-full rounded border border-[#C99838]/50 bg-white px-3 py-2 text-sm focus:border-[#B8862F] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Options */}
          <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6 space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#3D2B1F] flex items-center gap-2">
              <Truck className="h-5 w-5 text-[#B8862F]" />
              2. Delivery Option
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded border p-4 text-xs transition-colors ${
                  deliveryOption === "standard"
                    ? "border-[#B8862F] bg-[#FBF6E9]"
                    : "border-[#C99838]/30 bg-white"
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryOption === "standard"}
                  onChange={() => setDeliveryOption("standard")}
                  className="mt-0.5 accent-[#B8862F]"
                />
                <div>
                  <p className="font-semibold text-[#3D2B1F]">
                    Standard Delivery (5–7 Days)
                  </p>
                  <p className="text-[#6B5344]">
                    {subtotal >= 1999 ? "FREE above ₹1,999" : "₹99"}
                  </p>
                </div>
              </label>
              <label
                className={`flex cursor-pointer items-start gap-3 rounded border p-4 text-xs transition-colors ${
                  deliveryOption === "express"
                    ? "border-[#B8862F] bg-[#FBF6E9]"
                    : "border-[#C99838]/30 bg-white"
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryOption === "express"}
                  onChange={() => setDeliveryOption("express")}
                  className="mt-0.5 accent-[#B8862F]"
                />
                <div>
                  <p className="font-semibold text-[#3D2B1F]">
                    Express Priority (2–3 Days)
                  </p>
                  <p className="text-[#6B5344]">₹199 flat rate</p>
                </div>
              </label>
            </div>
          </div>

          {/* Mock Payment */}
          <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#3D2B1F]">
              3. Payment Method (Simulated Demo)
            </h2>
            <p className="rounded bg-[#FBF6E9] border border-[#C99838]/40 px-3 py-2 text-[11px] text-[#6B5344]">
              <strong>Demo Notice:</strong> This is a demonstration store. Do
              not enter real card or bank credentials — no real payment is
              processed or transmitted.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: "upi" as const, label: "UPI (Demo)", icon: Smartphone },
                { id: "card" as const, label: "Card (Demo)", icon: CreditCard },
                { id: "cod" as const, label: "Cash on Delivery", icon: Banknote },
              ].map((m) => (
                <label
                  key={m.id}
                  className={`flex cursor-pointer items-center gap-2.5 rounded border p-3.5 text-xs font-medium transition-colors ${
                    paymentMethod === m.id
                      ? "border-[#B8862F] bg-[#FBF6E9] text-[#3D2B1F]"
                      : "border-[#C99838]/30 bg-white text-[#6B5344]"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === m.id}
                    onChange={() => setPaymentMethod(m.id)}
                    className="accent-[#B8862F]"
                  />
                  <m.icon className="h-4 w-4 text-[#B8862F]" />
                  <span>{m.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="rounded-lg border border-[#C99838]/40 bg-[#FFFDF9] p-6 h-fit space-y-4 shadow-sm">
          <h2 className="font-serif text-2xl font-semibold text-[#3D2B1F]">
            Bag Summary ({cart.length})
          </h2>
          <ul className="divide-y divide-[#F4ECD8] max-h-64 overflow-y-auto text-xs">
            {cart.map((item) => (
              <li
                key={`${item.productId}-${item.size}-${item.colour}`}
                className="flex justify-between gap-3 py-2.5"
              >
                <div>
                  <p className="font-medium text-[#3D2B1F]">{item.name}</p>
                  <p className="text-[11px] text-[#6B5344]">
                    {item.size} • {item.colour} × {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-[#3D2B1F]">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-2 border-t border-[#F4ECD8] pt-3 text-xs">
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
            <div className="flex justify-between text-[#6B5344]">
              <span>Shipping</span>
              <span>{shippingFee === 0 ? "FREE" : formatINR(shippingFee)}</span>
            </div>
            <div className="flex justify-between border-t border-[#C99838]/30 pt-3 text-base font-semibold text-[#3D2B1F]">
              <span>Order Total</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="gold-gradient-btn w-full rounded-sm py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F] shadow-md"
          >
            Place Demo Order →
          </button>

          <p className="text-center text-[11px] text-[#8F651D]">
            Demo store - no real orders
          </p>
        </div>
      </form>
    </div>
  );
}
