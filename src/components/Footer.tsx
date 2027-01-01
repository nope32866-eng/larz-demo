import Link from "next/link";
import { LarzLogo } from "./LarzLogo";
import { CATEGORIES } from "@/data/categories";

export function Footer() {
  return (
    <footer className="border-t-[1.5px] border-[#C99838] bg-[#F4ECD8] text-[#3D2B1F]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <LarzLogo size="footer" />
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#8F651D]">
                  LARZ Fashion World
                </h3>
                <p className="text-xs uppercase tracking-[0.15em] text-[#6B5344]">
                  Modest Fashion for Modern Women
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#6B5344]">
              Celebrating heritage Indian craftsmanship and contemporary modest
              silhouettes—from heirloom zari lehengas to breathable everyday
              organic cottons.
            </p>
            <p className="inline-block rounded border border-[#C99838]/60 bg-[#FBF6E9] px-3 py-1 text-[11px] font-medium text-[#8F651D]">
              Demo store - no real orders
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-lg font-semibold uppercase tracking-wider text-[#8F651D] mb-4">
              Collections
            </h4>
            <ul className="grid grid-cols-1 gap-2 text-xs text-[#4A351D]">
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/category/${c.slug}`}
                    className="hover:text-[#B8862F] transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/shop"
                  className="font-semibold text-[#8F651D] hover:underline"
                >
                  Shop All 45+ Styles →
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif text-lg font-semibold uppercase tracking-wider text-[#8F651D] mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2 text-xs text-[#4A351D]">
              <li>
                <Link href="/account" className="hover:text-[#B8862F]">
                  My Account &amp; Orders
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#B8862F]">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#B8862F]">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/shipping-returns" className="hover:text-[#B8862F]">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#B8862F]">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#B8862F]">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand & Demo */}
          <div>
            <h4 className="font-serif text-lg font-semibold uppercase tracking-wider text-[#8F651D] mb-4">
              Atelier &amp; Demo
            </h4>
            <ul className="space-y-2 text-xs text-[#4A351D]">
              <li>
                <Link href="/our-story" className="hover:text-[#B8862F]">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#B8862F]">
                  Contact &amp; Boutique Appointments
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#B8862F]">
                  Shopping Bag (Use code{" "}
                  <span className="font-semibold text-[#8F651D]">LARZ10</span>)
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="font-semibold text-[#8F651D] hover:underline"
                >
                  Admin Dashboard Demo
                </Link>
              </li>
            </ul>
            <div className="mt-4 text-xs text-[#6B5344]">
              <p>Flagship Boutique: Banjara Hills, Hyderabad</p>
              <p>Concierge: care@larzfashion.demo</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#C99838]/40 pt-6 text-[11px] text-[#6B5344] sm:flex-row">
          <p>
            © {new Date().getFullYear()} LARZ Fashion World. All rights reserved.
          </p>
          <p className="font-medium text-[#8F651D]">
            Demo store - no real orders • Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
