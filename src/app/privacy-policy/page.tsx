export const metadata = {
  title: "Privacy Policy | LARZ Fashion World",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
          Legal (Demo)
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#3D2B1F]">
          Privacy Policy
        </h1>
      </div>

      <div className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6 sm:p-8 space-y-5 text-xs sm:text-sm leading-relaxed text-[#4A351D]">
        <p>
          LARZ Fashion World is a static front-end demonstration website. All
          shopping bag items, wishlist selections, demo login details, and demo
          orders are stored exclusively in your browser&apos;s{" "}
          <code>localStorage</code>.
        </p>
        <p>
          No personal data, payment credentials, or order records are
          transmitted to any external server or database. You may clear your
          browser storage at any time to reset all demo data.
        </p>
      </div>
    </div>
  );
}
