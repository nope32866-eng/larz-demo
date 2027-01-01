"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, addToCart, hydrated } = useStore();
  const wishlisted = hydrated && isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      originalPrice: product.originalPrice,
      size: product.sizes.includes("M") ? "M" : product.sizes[0],
      colour: product.colours[0].name,
      quantity: 1,
    });
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-[#C99838]/25 bg-[#FFFDF9] shadow-sm transition-all duration-300 hover:border-[#B8862F]/60 hover:shadow-[0_10px_28px_rgba(184,134,47,0.14)]">
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#FBF6E9]"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="rounded-sm bg-[#3D2B1F]/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#FBF6E9]">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="rounded-sm bg-[#B8862F] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
              Best Seller
            </span>
          )}
        </div>

        {/* Discount tag */}
        {product.discount > 0 && (
          <span className="absolute right-2.5 bottom-2.5 rounded-sm bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-[#8F651D] shadow-sm">
            {product.discount}% OFF
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#5A4224] shadow-sm transition-transform hover:scale-110"
        >
          <Heart
            className={`h-4 w-4 ${
              wishlisted ? "fill-[#B8862F] text-[#B8862F]" : ""
            }`}
          />
        </button>

        {/* Quick Add Overlay */}
        <button
          type="button"
          onClick={handleQuickAdd}
          className="gold-gradient-btn absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#3D2B1F] opacity-95 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Quick Add
        </button>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#8F651D]">
            <span>{product.category}</span>
            <span className="inline-flex items-center gap-0.5 font-medium text-[#6B5344]">
              <Star className="h-3 w-3 fill-[#C99838] text-[#C99838]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <Link href={`/product/${product.slug}`}>
            <h3 className="mt-1 font-serif text-base sm:text-[17px] font-semibold leading-snug text-[#3D2B1F] line-clamp-2 group-hover:text-[#B8862F] transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1 text-[11px] text-[#6B5344]">{product.fabric}</p>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[#F4ECD8] pt-2.5">
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-semibold text-[#3D2B1F]">
              {formatINR(product.price)}
            </span>
            <span className="text-xs text-[#8C7563] line-through">
              {formatINR(product.originalPrice)}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {product.colours.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-3 w-3 rounded-full border border-[#3D2B1F]/20"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
