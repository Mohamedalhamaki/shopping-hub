"use client";

import { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

function toArabicNum(n: number | string) {
  const arNums = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(n).replace(/[0-9]/g, (d) => arNums[parseInt(d)]);
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="bg-card border border-line rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform">
      <div className={`h-[150px] relative ${product.swatch}`}>
        {product.badge && (
          <span className="absolute top-2.5 right-2.5 text-[10.5px] font-bold px-2.5 py-1 rounded-full bg-pinetint text-pinedark font-num">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="text-[11px] text-taupe font-num mb-1">
          {product.place} · {product.material}
        </div>
        <h3 className="text-[15px] font-bold mb-2">{product.name}</h3>
        <div className="flex items-center justify-between">
          <div className="font-num font-medium text-[16px] text-pinedark">
            {toArabicNum(product.pricePerM2)} ج.م
            <small className="text-[11px] text-taupe font-normal"> / م²</small>
          </div>
          <button
            onClick={() => addItem(product, 1)}
            className="bg-ink text-white w-8 h-8 rounded-[9px] text-base"
            aria-label={`أضف ${product.name} إلى السلة`}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
