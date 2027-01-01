export const metadata = {
  title: "Shipping & Returns | LARZ Fashion World",
};

export default function ShippingReturnsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
          Policies (Demo)
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#3D2B1F]">
          Shipping &amp; Returns
        </h1>
      </div>

      <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6 sm:p-8 space-y-6 text-xs sm:text-sm leading-relaxed text-[#4A351D]">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-[#8F651D] mb-2">
            Domestic Shipping Across India
          </h2>
          <p>
            Standard Delivery (5–7 business days) is complimentary on all orders
            above ₹1,999, or ₹99 flat rate below ₹1,999. Express Priority
            Delivery (2–3 business days) is available for ₹199.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-[#8F651D] mb-2">
            14-Day Easy Size Exchanges &amp; Returns
          </h2>
          <p>
            Unworn garments with original tags intact may be exchanged for
            another size or returned within 14 days of delivery. Bridal
            custom-tailored lehengas are eligible for complimentary alteration
            adjustments.
          </p>
        </section>

        <p className="rounded bg-[#FBF6E9] border border-[#C99838]/40 px-4 py-2 text-xs text-[#8F651D] font-medium">
          Demo store - no real orders or shipments are processed.
        </p>
      </div>
    </div>
  );
}
