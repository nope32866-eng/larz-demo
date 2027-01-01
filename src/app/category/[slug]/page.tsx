import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { ShopCatalog } from "@/components/ShopCatalog";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = CATEGORY_MAP[slug];
  if (!category) notFound();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B5344]">
          Loading {category.name}...
        </div>
      }
    >
      <ShopCatalog fixedCategory={category} />
    </Suspense>
  );
}
