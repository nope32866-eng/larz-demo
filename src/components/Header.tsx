"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  ShoppingBag,
  Menu,
  X,
  Search,
  ChevronDown,
  User,
} from "lucide-react";
import { LarzLogo } from "./LarzLogo";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES } from "@/data/categories";

export function Header() {
  const { cartCount, wishlist, setIsCartOpen, user, hydrated } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FBF6E9] md:bg-white border-b-[2px] border-[#C99838] shadow-[0_2px_10px_rgba(61,43,31,0.05)]">
      <div className="mx-auto flex h-[56px] md:h-[95px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Circular Gold Logo overlapping header's bottom border */}
        <div className="relative z-50 -mb-7 md:-mb-12 flex items-center shrink-0">
          <LarzLogo size="header" />
        </div>

        {/* Center: Desktop Navigation in gold uppercase */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          <Link
            href="/"
            className="text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/shop?filter=new"
            className="text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            New Arrivals
          </Link>

          {/* Categories Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCatDropdownOpen(true)}
            onMouseLeave={() => setCatDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatDropdownOpen((v) => !v)}
              className="inline-flex items-center gap-1 text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#8F651D] hover:text-[#B8862F] transition-colors py-2"
            >
              Categories
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {catDropdownOpen && (
              <div className="absolute left-0 top-full w-64 rounded-md border border-[#C99838]/40 bg-[#FFFDF9] p-3 shadow-xl">
                <div className="grid gap-1">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      onClick={() => setCatDropdownOpen(false)}
                      className="flex items-center justify-between rounded px-3 py-2 text-xs font-medium tracking-wide text-[#3D2B1F] hover:bg-[#FBF6E9] hover:text-[#B8862F] transition-colors"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-[#8F651D]">→</span>
                    </Link>
                  ))}
                  <Link
                    href="/shop"
                    onClick={() => setCatDropdownOpen(false)}
                    className="mt-1 border-t border-[#C99838]/25 px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-[#B8862F] hover:text-[#8F651D]"
                  >
                    View All Collections
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/shop?filter=bestseller"
            className="text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            Best Sellers
          </Link>
          <Link
            href="/our-story"
            className="text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            Our Story
          </Link>
          <Link
            href="/contact"
            className="text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Desktop Search Toggle */}
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search products"
            className="hidden lg:inline-flex p-1.5 text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            <Search className="h-5 w-5 stroke-[1.6]" />
          </button>

          {/* Desktop Account Link */}
          <Link
            href="/account"
            aria-label={user ? "My Account" : "Sign In"}
            title={user ? `Signed in as ${user.name}` : "Sign In / My Orders"}
            className="hidden lg:inline-flex p-1.5 text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            <User className="h-5 w-5 stroke-[1.6]" />
          </Link>

          {/* Mobile Hamburger (matches mobile reference: Hamburger, Heart, Bag) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden p-1 text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 stroke-[1.6]" />
            ) : (
              <Menu className="h-6 w-6 stroke-[1.6]" />
            )}
          </button>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative p-1 text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            <Heart className="h-5 w-5 sm:h-[22px] sm:w-[22px] stroke-[1.6]" />
            {hydrated && wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#B8862F] px-1 text-[10px] font-semibold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Shopping Bag */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping bag"
            className="relative p-1 text-[#8F651D] hover:text-[#B8862F] transition-colors"
          >
            <ShoppingBag className="h-5 w-5 sm:h-[22px] sm:w-[22px] stroke-[1.6]" />
            {hydrated && cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#B8862F] px-1 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#C99838]/30 bg-[#FBF6E9] px-4 py-3">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search kurtis, Banarasi sarees, palazzos, linen tunics..."
              autoFocus
              className="flex-1 rounded border border-[#C99838]/50 bg-white px-4 py-2 text-sm text-[#3D2B1F] placeholder:text-[#8C7563] focus:border-[#B8862F] focus:outline-none"
            />
            <button
              type="submit"
              className="gold-gradient-btn rounded px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#C99838]/40 bg-[#FFFDF9] px-5 pt-9 pb-6 shadow-xl max-h-[82vh] overflow-y-auto">
          <form onSubmit={handleSearch} className="mb-5 flex gap-2">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search modest fashion..."
              className="flex-1 rounded border border-[#C99838]/50 bg-[#FBF6E9] px-3 py-2 text-sm text-[#3D2B1F] focus:border-[#B8862F] focus:outline-none"
            />
            <button
              type="submit"
              className="gold-gradient-btn rounded px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
            >
              Go
            </button>
          </form>

          <nav className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-[#4A351D] border-b border-[#F4ECD8]"
            >
              Home
            </Link>
            <Link
              href="/shop?filter=new"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-[#4A351D] border-b border-[#F4ECD8]"
            >
              New Arrivals
            </Link>

            <div className="border-b border-[#F4ECD8]">
              <button
                type="button"
                onClick={() => setMobileCatOpen((v) => !v)}
                className="flex w-full items-center justify-between py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-[#4A351D]"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileCatOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileCatOpen && (
                <div className="mb-2 grid grid-cols-1 gap-1 pl-3">
                  {CATEGORIES.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/category/${c.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-1.5 text-xs font-medium text-[#6B5344] hover:text-[#B8862F]"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/shop?filter=bestseller"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-[#4A351D] border-b border-[#F4ECD8]"
            >
              Best Sellers
            </Link>
            <Link
              href="/our-story"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-[#4A351D] border-b border-[#F4ECD8]"
            >
              Our Story
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-[#4A351D] border-b border-[#F4ECD8]"
            >
              Contact
            </Link>
            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-[#8F651D] border-b border-[#F4ECD8]"
            >
              {user ? `My Account (${user.name})` : "Sign In / My Orders"}
            </Link>
            <Link
              href="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium uppercase tracking-[0.12em] text-[#4A351D] border-b border-[#F4ECD8]"
            >
              Track Order
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#8C7563]"
            >
              Admin Demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
