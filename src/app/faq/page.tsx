export const metadata = {
  title: "FAQ | LARZ Fashion World",
};

const FAQS = [
  {
    q: "Is LARZ Fashion World a real store?",
    a: "This is a demonstration e-commerce website showcasing LARZ Fashion World. No real payments are processed and no real orders are shipped.",
  },
  {
    q: "How do I apply the LARZ10 promo code?",
    a: "Open your Shopping Bag drawer or visit the Cart page and enter LARZ10 in the promo code box to receive 10% off your bag subtotal.",
  },
  {
    q: "Are your kurtis and gowns lined for modesty?",
    a: "Yes. All lighter weaves such as Chanderi, Kota Doria, Georgette, and Organza include soft, breathable cotton or santoon linings.",
  },
  {
    q: "What sizes do you offer?",
    a: "Most kurtis, salwar suits, gowns, tops, and palazzos are available in XS through XXL. Sarees and dupattas are Free Size.",
  },
  {
    q: "How can I track my demo order?",
    a: "After placing an order at Checkout, click 'Track Order' or visit /track-order and enter your Order ID (e.g. LRZ-2027-1042).",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
          Help Center
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#3D2B1F]">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6"
          >
            <h2 className="font-serif text-xl font-semibold text-[#3D2B1F]">
              {item.q}
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#6B5344]">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
