"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Star,
  Ruler,
  ShieldCheck,
  Truck,
  X,
  Check,
} from "lucide-react";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted, hydrated } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );
  const [selectedColour, setSelectedColour] = useState(product.colours[0].name);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const wishlisted = hydrated && isWishlisted(product.id);

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      originalPrice: product.originalPrice,
      size: selectedSize,
      colour: selectedColour,
      quantity: 1,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-[#6B5344]">
        <Link href="/" className="hover:text-[#B8862F]">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/category/${product.categorySlug}`}
          className="hover:text-[#B8862F]"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-[#3D2B1F] font-medium truncate">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] shadow-sm">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex gap-3">
            {product.images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setSelectedImage(idx)}
                className={`h-24 w-20 overflow-hidden rounded border-2 bg-[#FFFDF9] transition-all ${
                  selectedImage === idx
                    ? "border-[#B8862F] ring-2 ring-[#B8862F]/30"
                    : "border-[#C99838]/30 opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F651D]">
              {product.category}
            </span>
            <span
              className={`rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                product.stockStatus === "In Stock"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              {product.stockStatus}
            </span>
          </div>

          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3 text-xs text-[#6B5344]">
            <span className="inline-flex items-center gap-1 font-semibold text-[#3D2B1F]">
              <Star className="h-4 w-4 fill-[#C99838] text-[#C99838]" />
              {product.rating.toFixed(1)}
            </span>
            <span>({product.reviewCount} verified reviews)</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3 border-y border-[#C99838]/25 py-4">
            <span className="text-2xl sm:text-3xl font-semibold text-[#3D2B1F]">
              {formatINR(product.price)}
            </span>
            <span className="text-base text-[#8C7563] line-through">
              {formatINR(product.originalPrice)}
            </span>
            <span className="rounded bg-[#B8862F]/15 px-2.5 py-0.5 text-xs font-semibold text-[#8F651D]">
              Save {product.discount}%
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#4A351D]">
            {product.description}
          </p>

          {/* Colour Selector */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]">
              Colour:{" "}
              <span className="font-normal text-[#6B5344]">
                {selectedColour}
              </span>
            </p>
            <div className="mt-2.5 flex gap-3">
              {product.colours.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColour(c.name)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-all ${
                    selectedColour === c.name
                      ? "border-[#B8862F] bg-[#FFFDF9] font-semibold ring-1 ring-[#B8862F]"
                      : "border-[#C99838]/40 bg-white hover:border-[#B8862F]"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-[#3D2B1F]/20"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector + Size Guide */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]">
                Select Size:{" "}
                <span className="font-normal text-[#8F651D]">
                  {selectedSize}
                </span>
              </p>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#8F651D] hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" />
                Size Guide
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`min-w-[48px] rounded border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selectedSize === s
                      ? "border-[#B8862F] bg-[#3D2B1F] text-[#FBF6E9]"
                      : "border-[#C99838]/50 bg-white text-[#3D2B1F] hover:border-[#B8862F]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleAdd}
              className="gold-gradient-btn flex-1 inline-flex items-center justify-center gap-2 rounded-sm px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#3D2B1F] shadow-md"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-4 w-4" />
                  Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={`inline-flex items-center justify-center gap-2 rounded-sm border px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                wishlisted
                  ? "border-[#B8862F] bg-[#B8862F]/10 text-[#8F651D]"
                  : "border-[#B8862F] bg-white text-[#3D2B1F] hover:bg-[#F4ECD8]"
              }`}
            >
              <Heart
                className={`h-4 w-4 ${
                  wishlisted ? "fill-[#B8862F] text-[#B8862F]" : ""
                }`}
              />
              {wishlisted ? "Saved" : "Wishlist"}
            </button>
          </div>

          {/* Details & Care */}
          <div className="mt-8 space-y-3 rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-5 text-xs">
            <div className="flex justify-between border-b border-[#F4ECD8] pb-2">
              <span className="font-semibold text-[#3D2B1F]">Fabric</span>
              <span className="text-[#6B5344]">{product.fabric}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#F4ECD8] pb-2">
              <span className="font-semibold text-[#3D2B1F] shrink-0">
                Care Instructions
              </span>
              <span className="text-right text-[#6B5344]">
                {product.careInstructions}
              </span>
            </div>
            <div className="flex items-center gap-2 pt-1 text-[#6B5344]">
              <Truck className="h-4 w-4 text-[#B8862F]" />
              <span>
                Free standard shipping over ₹1,999 • Use code{" "}
                <strong className="text-[#8F651D]">LARZ10</strong> for 10% off
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#6B5344]">
              <ShieldCheck className="h-4 w-4 text-[#B8862F]" />
              <span>14-day hassle-free size exchange</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#C99838]/30 pt-12">
          <h2 className="font-serif text-3xl font-semibold text-[#3D2B1F] mb-6">
            You May Also Love
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#3D2B1F]/50"
            onClick={() => setSizeGuideOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg rounded-lg border border-[#C99838] bg-[#FFFDF9] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F4ECD8] pb-3 mb-4">
              <h3 className="font-serif text-2xl font-semibold text-[#3D2B1F]">
                LARZ Modest Size Guide (Inches)
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
              >
                <X className="h-5 w-5 text-[#6B5344]" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#C99838]/40 text-[#8F651D] uppercase">
                    <th className="py-2">Size</th>
                    <th className="py-2">Bust</th>
                    <th className="py-2">Waist</th>
                    <th className="py-2">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F4ECD8]">
                  {[
                    ["XS", "34", "28", "37"],
                    ["S", "36", "30", "39"],
                    ["M", "38", "32", "41"],
                    ["L", "40", "34", "43"],
                    ["XL", "42", "36", "45"],
                    ["XXL", "44", "38", "47"],
                  ].map(([sz, b, w, h]) => (
                    <tr key={sz}>
                      <td className="py-2 font-semibold">{sz}</td>
                      <td className="py-2">{b}&Prime;</td>
                      <td className="py-2">{w}&Prime;</td>
                      <td className="py-2">{h}&Prime;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[11px] text-[#6B5344]">
              Garments are tailored with a comfortable 1.5-inch modest ease
              allowance. Between sizes? We recommend sizing up for a relaxed
              drape.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
