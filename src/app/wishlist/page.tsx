"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-[#C99838]/30 pb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F651D]">
          Saved Favorites
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
          Your Wishlist ({hydrated ? savedProducts.length : 0})
        </h1>
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-[#6B5344]">
          Loading your wishlist...
        </div>
      ) : savedProducts.length === 0 ? (
        <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-12 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FBF6E9] border border-[#C99838]/40">
            <Heart className="h-6 w-6 text-[#B8862F]" />
          </div>
          <h2 className="font-serif text-2xl text-[#3D2B1F]">
            No saved items yet
          </h2>
          <p className="mt-2 text-xs text-[#6B5344] max-w-md mx-auto">
            Tap the heart icon on any kurti, lehenga, saree, or tunic to save it
            here for later.
          </p>
          <Link
            href="/shop"
            className="gold-gradient-btn mt-6 inline-block rounded px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
