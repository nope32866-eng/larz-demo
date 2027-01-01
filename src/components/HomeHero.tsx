"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MOBILE_SLIDES = [
  {
    subtitle: "MODEST FASHION FOR MODERN WOMEN",
    titleLines: ["ELEGANCE", "IN EVERY", "DRAPE"],
    href: "/shop",
    cta: "EXPLORE THE COLLECTION",
  },
  {
    subtitle: "HERITAGE WEAVES & FESTIVE DRAPES",
    titleLines: ["TIMELESS", "BANARASI", "GRACE"],
    href: "/category/sarees",
    cta: "SHOP SILK SAREES",
  },
  {
    subtitle: "EVENING & NIKAH COUTURE",
    titleLines: ["RADIANT", "MODEST", "GOWNS"],
    href: "/category/gowns",
    cta: "DISCOVER GOWNS",
  },
  {
    subtitle: "BREATHABLE EVERYDAY ESSENTIALS",
    titleLines: ["EFFORTLESS", "DAILY", "STYLE"],
    href: "/category/tops-tunics",
    cta: "SHOP TOPS & TUNICS",
  },
];

export function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % MOBILE_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = MOBILE_SLIDES[activeSlide];

  return (
    <section className="relative w-full overflow-hidden bg-[#FBF6E9]">
      {/* ================= DESKTOP HERO (md and up: full 16:9 image visible, no top crop) ================= */}
      <div className="relative hidden md:block w-full aspect-[16/9]">
        <img
          src="/images/hero-desktop-boutique.jpg"
          alt="LARZ Fashion World boutique collection"
          className="h-full w-full object-cover object-center"
        />
        {/* Soft left-side cream fade so gold serif & brown subtitle stay crisp */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(251,246,233,0.88) 0%, rgba(251,246,233,0.7) 30%, rgba(251,246,233,0.25) 47%, rgba(251,246,233,0) 60%)",
          }}
        />

        <div className="absolute inset-0 z-10 mx-auto flex h-full max-w-[1440px] items-center pl-[70px] pr-8">
          <div className="max-w-xl animate-fade-in-up">
            <h1 className="font-serif text-[46px] lg:text-[56px] xl:text-[62px] font-medium uppercase leading-[1.08] tracking-[0.03em] text-[#8F6018] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
              Elegance in Every
              <br />
              Drape
            </h1>
            <p className="mt-3 text-sm lg:text-[15px] font-semibold uppercase tracking-[0.16em] text-[#3D2B1F] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)]">
              Modest Fashion for Modern Women
            </p>
            <div className="mt-7">
              <Link
                href="/shop"
                className="gold-gradient-btn inline-flex items-center gap-3 rounded-[2px] px-7 py-3.5 text-xs lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#3D2B1F] shadow-md"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE HERO (< md: full 9:16 image visible, matching reference) ================= */}
      <div className="relative md:hidden w-full aspect-[9/16]">
        <img
          src="/images/hero-mobile-boutique.jpg"
          alt="LARZ Fashion World boutique collection"
          className="h-full w-full object-cover object-center"
        />

        {/* Soft upper cream fade so mobile headline & subtitle stay crisp above the women */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(251,246,233,0.75) 0%, rgba(251,246,233,0.5) 26%, rgba(251,246,233,0.12) 42%, rgba(251,246,233,0) 52%)",
          }}
        />

        {/* Upper-half centered typography matching uploaded mobile reference */}
        <div className="absolute inset-x-0 top-0 z-10 flex flex-col items-center text-center px-4 pt-12 sm:pt-14">
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#4A351D] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)]">
            {current.subtitle}
          </p>
          <h1 className="mt-2 font-serif text-[40px] sm:text-[46px] font-medium uppercase leading-[1.03] tracking-[0.03em] text-[#9E7022] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            {current.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <Link
            href={current.href}
            className="gold-gradient-btn mt-4 inline-flex items-center gap-2 rounded-[2px] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#3D2B1F] shadow-md"
          >
            <span>{current.cta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 4-Slide Carousel Dots */}
        <div
          className="absolute bottom-3.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5"
          role="tablist"
          aria-label="Hero slides"
        >
          {MOBILE_SLIDES.map((slide, idx) => (
            <button
              key={slide.subtitle}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-2 w-2 rounded-full border border-[#8F651D] transition-all ${
                idx === activeSlide
                  ? "bg-[#8F651D] scale-110"
                  : "bg-transparent hover:bg-[#C99838]/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ================= GOLD-BORDERED STRIP ================= */}
      <div className="gold-border-strip bg-[#FBF6E9] md:bg-[#FFFDF9] h-[30px] md:h-[52px] flex items-center justify-center px-2 text-center">
        <p className="whitespace-nowrap text-[8.5px] sm:text-[10.5px] md:text-[13px] font-medium uppercase tracking-[0.11em] sm:tracking-[0.2em] text-[#6B4C23]">
          Finest Fabrics &bull; Graceful Designs &bull; Timeless Style
        </p>
      </div>
    </section>
  );
}
