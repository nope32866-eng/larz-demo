"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Award,
  ArrowRight,
  Star,
  CheckCircle2,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";

const TESTIMONIALS = [
  {
    name: "Zoya Siddiqui",
    city: "Hyderabad",
    quote:
      "The Sage Green Salwar Suit draped like a dream for my sister's engagement. Modest sleeves, breathable Chanderi, and zero compromise on elegance.",
    item: "Sage Green Floral Embroidered Salwar Suit",
  },
  {
    name: "Ananya Deshmukh",
    city: "Mumbai",
    quote:
      "I live in the Ivory Pleated Palazzos and Jaipur Block-Printed Kurtis. Even in Mumbai humidity, the cotton stays crisp and opaque all day.",
    item: "Jaipur Mustard & Maroon Block-Printed Kurti",
  },
  {
    name: "Fathima Noor",
    city: "Bengaluru",
    quote:
      "Finally a brand that understands modern modest silhouettes without sacrificing heritage zari craft. The Royal Magenta Lehenga was a showstopper!",
    item: "Royal Magenta & Gold Zari Bridal Lehenga",
  },
];

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      localStorage.setItem("larz_newsletter_email", email.trim());
    } catch {}
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="bg-[#FBF6E9]">
      {/* 1. Hero + Gold-bordered Strip */}
      <HomeHero />

      {/* 2. Category Tiles */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col items-center text-center mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
            Curated Wardrobe
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
            Shop by Category
          </h2>
          <div className="mt-3 h-[1.5px] w-20 bg-[#C99838]" />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B8862F] hover:shadow-lg"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#F4ECD8]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-3 text-center">
                <h3 className="font-serif text-lg font-semibold text-[#3D2B1F] group-hover:text-[#B8862F] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#8F651D]">
                  {cat.tagline}
                </p>
              </div>
            </Link>
          ))}
          {/* View All Card on 10th slot for balanced 5-col desktop grid */}
          <Link
            href="/shop"
            className="group flex flex-col items-center justify-center rounded-lg border border-dashed border-[#B8862F] bg-[#F4ECD8]/60 p-6 text-center transition-colors hover:bg-[#F4ECD8]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8862F] bg-white text-[#B8862F] group-hover:bg-[#B8862F] group-hover:text-white transition-colors">
              <ArrowRight className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-serif text-xl font-semibold text-[#3D2B1F]">
              View All
            </h3>
            <p className="mt-1 text-xs text-[#6B5344]">
              Explore all 45+ modest designs
            </p>
          </Link>
        </div>
      </section>

      {/* 3. New Arrivals */}
      <section className="border-t border-[#C99838]/20 bg-[#FFFDF9] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
                Fresh from the Atelier
              </span>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop?filter=new"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8F651D] hover:text-[#B8862F]"
            >
              View All New Arrivals <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Festive Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl border-[1.5px] border-[#C99838] bg-gradient-to-r from-[#3D2B1F] via-[#513726] to-[#3D2B1F] px-6 py-10 sm:px-12 sm:py-14 text-[#FBF6E9] shadow-xl">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-[#E2BE5B]/60 bg-[#B8862F]/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E2BE5B]">
                The Royal Festive Edit
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FBF6E9]">
                Heirloom Zari &amp; Bridal Drapes
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#E6D9C2] leading-relaxed">
                Celebrate weddings, Eid, and festive evenings in handcrafted
                lehengas, Banarasi sarees, and Anarkali gowns. Enjoy an extra{" "}
                <strong className="text-[#E2BE5B]">10% off</strong> with code{" "}
                <code className="rounded bg-white/10 px-2 py-0.5 font-mono text-[#E2BE5B]">
                  LARZ10
                </code>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/category/lehengas"
                className="gold-gradient-btn rounded-sm px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F]"
              >
                Shop Festive Lehengas →
              </Link>
              <Link
                href="/category/sarees"
                className="rounded-sm border border-[#E2BE5B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2BE5B] hover:bg-[#E2BE5B]/10 transition-colors"
              >
                Explore Sarees
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
              Most Loved by Our Community
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
              Best Sellers
            </h2>
          </div>
          <Link
            href="/shop?filter=bestseller"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8F651D] hover:text-[#B8862F]"
          >
            View All Best Sellers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Brand Highlights */}
      <section className="border-y border-[#C99838]/30 bg-[#FFFDF9] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Sparkles,
                title: "Finest Natural Fabrics",
                desc: "Breathable 60s cotton, Chanderi silk, organza, and organic jersey.",
              },
              {
                icon: ShieldCheck,
                title: "Designed for Modesty",
                desc: "Thoughtful necklines, full/three-quarter sleeves, and opaque linings.",
              },
              {
                icon: Award,
                title: "Artisanal Craftsmanship",
                desc: "Authentic Jaipur block prints, Lucknowi chikankari, and zari work.",
              },
              {
                icon: Truck,
                title: "Pan-India Express Care",
                desc: "Complimentary standard shipping above ₹1,999 & easy 14-day exchanges.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center rounded-lg border border-[#C99838]/25 bg-[#FBF6E9] p-6 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C99838] bg-white text-[#B8862F]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#3D2B1F]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B5344]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Sample Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
            Words of Grace
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
            Loved Across India
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6 shadow-sm"
            >
              <div>
                <div className="flex gap-1 text-[#C99838] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#C99838]" />
                  ))}
                </div>
                <p className="font-serif text-lg italic leading-relaxed text-[#3D2B1F]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-[#F4ECD8] pt-3">
                <p className="text-xs font-semibold text-[#3D2B1F]">
                  {t.name} —{" "}
                  <span className="font-normal text-[#6B5344]">{t.city}</span>
                </p>
                <p className="mt-0.5 text-[11px] text-[#8F651D]">{t.item}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Newsletter */}
      <section className="border-t border-[#C99838]/30 bg-[#FFFDF9] py-14">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
            Join the Atelier List
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#3D2B1F]">
            Receive Early Access &amp; Festive Previews
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B5344]">
            Be the first to discover limited-edition weaves, lookbooks, and
            members-only privileges.
          </p>

          {subscribed ? (
            <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-emerald-600/30 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="h-5 w-5" />
              Welcome to LARZ Fashion World! Use code <strong>LARZ10</strong>{" "}
              for 10% off your first bag.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full sm:w-80 rounded-sm border border-[#C99838]/60 bg-[#FBF6E9] px-4 py-3 text-sm text-[#3D2B1F] placeholder:text-[#8C7563] focus:border-[#B8862F] focus:outline-none"
              />
              <button
                type="submit"
                className="gold-gradient-btn rounded-sm px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#3D2B1F]"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
