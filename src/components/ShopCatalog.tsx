"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, Search } from "lucide-react";
import {
  PRODUCTS,
  ALL_FABRICS,
  ALL_SIZES,
  ALL_COLOURS,
} from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { ProductCard } from "./ProductCard";
import { Category } from "@/types/store";

interface ShopCatalogProps {
  fixedCategory?: Category;
}

export function ShopCatalog({ fixedCategory }: ShopCatalogProps) {
  const searchParams = useSearchParams();
  return (
    <ShopCatalogInner
      key={searchParams.toString()}
      fixedCategory={fixedCategory}
      initialQuery={searchParams.get("q") || ""}
      initialFilter={searchParams.get("filter") || ""}
    />
  );
}

function ShopCatalogInner({
  fixedCategory,
  initialQuery,
  initialFilter,
}: ShopCatalogProps & { initialQuery: string; initialFilter: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    fixedCategory ? [fixedCategory.slug] : []
  );
  const [priceRange, setPriceRange] = useState<string>("all");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColours, setSelectedColours] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [onlyNew, setOnlyNew] = useState(initialFilter === "new");
  const [onlyBestSeller, setOnlyBestSeller] = useState(
    initialFilter === "bestseller"
  );
  const [sortBy, setSortBy] = useState<string>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleItem = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    val: string
  ) => {
    setList(list.includes(val) ? list.filter((v) => v !== val) : [...list, val]);
  };

  const clearAll = () => {
    setQuery("");
    if (!fixedCategory) setSelectedCategories([]);
    setPriceRange("all");
    setSelectedSizes([]);
    setSelectedColours([]);
    setSelectedFabrics([]);
    setOnlyNew(false);
    setOnlyBestSeller(false);
    setSortBy("featured");
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let res = PRODUCTS.filter((p) => {
      if (fixedCategory && p.categorySlug !== fixedCategory.slug) return false;
      if (
        !fixedCategory &&
        selectedCategories.length > 0 &&
        !selectedCategories.includes(p.categorySlug)
      ) {
        return false;
      }
      if (onlyNew && !p.isNew) return false;
      if (onlyBestSeller && !p.isBestSeller) return false;

      if (priceRange === "under1500" && p.price >= 1500) return false;
      if (priceRange === "1500to4999" && (p.price < 1500 || p.price >= 5000))
        return false;
      if (priceRange === "5000plus" && p.price < 5000) return false;

      if (
        selectedSizes.length > 0 &&
        !selectedSizes.some((s) => p.sizes.includes(s))
      ) {
        return false;
      }
      if (
        selectedColours.length > 0 &&
        !selectedColours.some((c) => p.colours.some((pc) => pc.name === c))
      ) {
        return false;
      }
      if (
        selectedFabrics.length > 0 &&
        !selectedFabrics.includes(p.fabric)
      ) {
        return false;
      }
      if (q) {
        const hay =
          `${p.name} ${p.category} ${p.fabric} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      res = [...res].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      res = [...res].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      res = [...res].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "newest") {
      res = [...res].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }

    return res;
  }, [
    fixedCategory,
    selectedCategories,
    onlyNew,
    onlyBestSeller,
    priceRange,
    selectedSizes,
    selectedColours,
    selectedFabrics,
    query,
    sortBy,
  ]);

  const FilterPanel = (
    <div className="space-y-6 text-xs">
      {/* Quick Flags */}
      <div>
        <h3 className="font-serif text-base font-semibold text-[#3D2B1F] mb-2.5">
          Highlights
        </h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyNew}
              onChange={(e) => setOnlyNew(e.target.checked)}
              className="accent-[#B8862F]"
            />
            <span>New Arrivals</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyBestSeller}
              onChange={(e) => setOnlyBestSeller(e.target.checked)}
              className="accent-[#B8862F]"
            />
            <span>Best Sellers</span>
          </label>
        </div>
      </div>

      {/* Category (only when not on fixed category page) */}
      {!fixedCategory && (
        <div className="border-t border-[#C99838]/25 pt-4">
          <h3 className="font-serif text-base font-semibold text-[#3D2B1F] mb-2.5">
            Category
          </h3>
          <div className="space-y-1.5">
            {CATEGORIES.map((c) => (
              <label
                key={c.slug}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(c.slug)}
                  onChange={() =>
                    toggleItem(selectedCategories, setSelectedCategories, c.slug)
                  }
                  className="accent-[#B8862F]"
                />
                <span>{c.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price */}
      <div className="border-t border-[#C99838]/25 pt-4">
        <h3 className="font-serif text-base font-semibold text-[#3D2B1F] mb-2.5">
          Price (₹)
        </h3>
        <div className="space-y-1.5">
          {[
            { id: "all", label: "All Prices" },
            { id: "under1500", label: "Under ₹1,500" },
            { id: "1500to4999", label: "₹1,500 – ₹4,999" },
            { id: "5000plus", label: "₹5,000 & Above" },
          ].map((opt) => (
            <label
              key={opt.id}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="priceRange"
                checked={priceRange === opt.id}
                onChange={() => setPriceRange(opt.id)}
                className="accent-[#B8862F]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="border-t border-[#C99838]/25 pt-4">
        <h3 className="font-serif text-base font-semibold text-[#3D2B1F] mb-2.5">
          Size
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {ALL_SIZES.map((s) => {
            const active = selectedSizes.includes(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => toggleItem(selectedSizes, setSelectedSizes, s)}
                className={`rounded border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-[#B8862F] bg-[#B8862F] text-white"
                    : "border-[#C99838]/40 bg-white text-[#3D2B1F] hover:border-[#B8862F]"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fabric */}
      <div className="border-t border-[#C99838]/25 pt-4">
        <h3 className="font-serif text-base font-semibold text-[#3D2B1F] mb-2.5">
          Fabric
        </h3>
        <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
          {ALL_FABRICS.map((f) => (
            <label key={f} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedFabrics.includes(f)}
                onChange={() =>
                  toggleItem(selectedFabrics, setSelectedFabrics, f)
                }
                className="accent-[#B8862F]"
              />
              <span>{f}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Colour */}
      <div className="border-t border-[#C99838]/25 pt-4">
        <h3 className="font-serif text-base font-semibold text-[#3D2B1F] mb-2.5">
          Colour
        </h3>
        <div className="flex flex-wrap gap-2">
          {ALL_COLOURS.slice(0, 14).map((c) => {
            const active = selectedColours.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                title={c.name}
                onClick={() =>
                  toggleItem(selectedColours, setSelectedColours, c.name)
                }
                className={`h-6 w-6 rounded-full border-2 transition-transform ${
                  active
                    ? "border-[#3D2B1F] scale-110 ring-2 ring-[#B8862F]"
                    : "border-[#C99838]/40"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={clearAll}
        className="w-full rounded border border-[#B8862F] py-2 text-xs font-semibold uppercase tracking-wider text-[#8F651D] hover:bg-[#B8862F] hover:text-white transition-colors"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Banner */}
      <div className="mb-8 rounded-lg border border-[#C99838]/35 bg-[#FFFDF9] p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F651D]">
          {fixedCategory ? fixedCategory.tagline : "LARZ Fashion World"}
        </p>
        <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
          {fixedCategory
            ? fixedCategory.name
            : onlyNew
              ? "New Arrivals"
              : onlyBestSeller
                ? "Best Sellers"
                : "All Modest Collections"}
        </h1>
        <p className="mt-2 max-w-2xl text-xs sm:text-sm text-[#6B5344]">
          {fixedCategory
            ? fixedCategory.description
            : "Discover handcrafted Kurtis, Lehengas, Sarees, Salwar Suits, Gowns, and everyday modest casuals."}
        </p>
      </div>

      {/* Controls Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2 min-w-[220px] max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7563]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search styles, fabrics..."
              className="w-full rounded border border-[#C99838]/50 bg-white pl-9 pr-3 py-2 text-xs sm:text-sm text-[#3D2B1F] focus:border-[#B8862F] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded border border-[#B8862F] bg-white px-3 py-2 text-xs font-semibold text-[#8F651D]"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[#6B5344]">
            Showing <strong>{filtered.length}</strong> styles
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="rounded border border-[#C99838]/50 bg-white px-3 py-2 text-xs text-[#3D2B1F] focus:border-[#B8862F] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-5 h-fit sticky top-24">
          {FilterPanel}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {filtered.length === 0 ? (
            <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-12 text-center">
              <p className="font-serif text-2xl text-[#3D2B1F]">
                No matching styles found
              </p>
              <p className="mt-2 text-xs text-[#6B5344]">
                Try clearing some filters or searching for another fabric or
                category.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="gold-gradient-btn mt-5 rounded px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#3D2B1F]/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto bg-[#FFFDF9] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#C99838]/30 pb-3">
              <h2 className="font-serif text-xl font-semibold text-[#3D2B1F]">
                Filters
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5 text-[#6B5344]" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
