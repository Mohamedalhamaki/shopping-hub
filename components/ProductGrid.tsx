"use client";

import { useState } from "react";
import { Product } from "@/lib/products";
import ProductCard from "./ProductCard";

const filters: { key: string; label: string }[] = [
  { key: "all", label: "الكل" },
  { key: "marble", label: "رخامي" },
  { key: "wood", label: "خشبي" },
  { key: "geo", label: "هندسي" },
  { key: "kids", label: "أطفال" },
  { key: "plain", label: "سادة" }
];

export default function ProductGrid({ products }: { products: Product[] }) {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <section id="products" className="py-10">
      <div className="max-w-[1180px] mx-auto px-7">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="font-display text-2xl">تشكيلة بديل السجاد</h2>
            <p className="text-taupe text-sm mt-1.5">فلتر حسب التصميم عشان توصل لأنسب حل لأوضتك</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5 mb-7">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`px-4.5 py-2 rounded-full text-sm font-medium border ${
                active === f.key ? "bg-pine border-pine text-white" : "bg-card border-line text-inksoft"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
