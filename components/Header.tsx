"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const { items } = useCart();

  return (
    <header className="bg-card border-b border-line">
      <div className="max-w-[1180px] mx-auto px-7 flex items-center justify-between py-2 text-xs text-taupe border-b border-dashed border-line">
        <span>🚚 شحن لجميع محافظات مصر خلال ٣-٥ أيام عمل</span>
        <span>الدفع عند الاستلام متاح · فودافون كاش · إنستاباي</span>
      </div>
      <div className="max-w-[1180px] mx-auto px-7 flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-[9px] bg-pine relative overflow-hidden" />
          <div>
            <b className="font-display text-xl">Shopping Hub</b>
            <small className="block text-[11px] text-taupe font-num">أدوات منزلية وديكور عصري</small>
          </div>
        </Link>
        <nav className="hidden md:flex gap-6 text-[14.5px] font-medium">
          <Link href="/" className="border-b-2 border-brass pb-1.5">بديل السجاد</Link>
          <Link href="/cart" className="pb-1.5">السلة</Link>
        </nav>
        <Link href="/cart" className="relative w-9 h-9 flex items-center justify-center">
          🛒
          {items.length > 0 && (
            <span className="absolute -top-1 -left-1.5 bg-brass text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {items.length}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
