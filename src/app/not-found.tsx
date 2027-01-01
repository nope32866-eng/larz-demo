import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8F651D]">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#3D2B1F]">
        This Drape Could Not Be Found
      </h1>
      <p className="mt-3 text-sm text-[#6B5344]">
        The page you are looking for may have moved or is no longer available.
        Explore our latest modest ethnic and casual collections instead.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/"
          className="gold-gradient-btn rounded-sm px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#3D2B1F]"
        >
          Return Home
        </Link>
        <Link
          href="/shop"
          className="rounded-sm border border-[#B8862F] bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#8F651D] hover:bg-[#F4ECD8]"
        >
          Shop All
        </Link>
      </div>
    </div>
  );
}
