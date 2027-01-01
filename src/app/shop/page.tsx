import React, { Suspense } from "react";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata = {
  title: "Shop All Collections | LARZ Fashion World",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B5344]">
          Loading LARZ collection...
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
