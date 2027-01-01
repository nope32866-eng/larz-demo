import Link from "next/link";

export const metadata = {
  title: "Our Story | LARZ Fashion World",
};

export default function OurStoryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F651D]">
          The House of LARZ
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#3D2B1F]">
          Elegance in Every Drape
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#6B5344]">
          Founded on the belief that modesty and modern luxury belong together,
          LARZ Fashion World partners with master weavers and block-printers
          across Jaipur, Varanasi, and Lucknow to craft garments that honour
          tradition while moving effortlessly with the modern woman.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#C99838]/40 bg-[#FFFDF9] shadow-sm">
        <img
          src="/images/hero-desktop.webp"
          alt="LARZ Fashion World Heritage Collection"
          className="h-72 sm:h-96 w-full object-cover object-center"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            title: "Natural, Breathable Weaves",
            body: "From 60s cambric cotton and handspun mulmul to pure Katan Banarasi silk, every fabric is chosen for skin-friendly drape and year-round comfort.",
          },
          {
            title: "Thoughtful Modest Tailoring",
            body: "Higher necklines, elbow and full-sleeve options, opaque cotton linings, and generous flares ensure effortless poise from workday to wedding.",
          },
          {
            title: "Artisan-First Craft",
            body: "Every zari border, chikankari motif, and Ajrakh print supports small family ateliers preserving centuries-old Indian textile heritage.",
          },
        ].map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-lg border border-[#C99838]/30 bg-[#FFFDF9] p-6"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#8F651D]">
              {pillar.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#4A351D]">
              {pillar.body}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/shop"
          className="gold-gradient-btn inline-block rounded-sm px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#3D2B1F]"
        >
          Explore the Collection →
        </Link>
      </div>
    </div>
  );
}
