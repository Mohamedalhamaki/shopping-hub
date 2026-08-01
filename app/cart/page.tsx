"use client";

import { useCart } from "@/lib/cart-context";

function toArabicNum(n: number | string) {
  const arNums = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(n).replace(/[0-9]/g, (d) => arNums[parseInt(d)]);
}

export default function CartPage() {
  const { items, removeItem, totalPrice } = useCart();

  return (
    <main className="max-w-[800px] mx-auto px-7 py-12">
      <h1 className="font-display text-2xl mb-6">سلة المشتريات</h1>
      {items.length === 0 ? (
        <p className="text-taupe">السلة فاضية لسه. ارجع للتشكيلة وابدأ تختار.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="bg-card border border-line rounded-xl p-4 flex justify-between items-center"
            >
              <div>
                <div className="font-bold mb-1">{item.name}</div>
                <div className="text-xs text-taupe font-num">
                  {toArabicNum(item.areaM2)} م² × {toArabicNum(item.pricePerM2)} ج.م
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-num font-medium">
                  {toArabicNum(Math.round(item.areaM2 * item.pricePerM2))} ج.م
                </span>
                <button
                  onClick={() => removeItem(item.productId)}
                  className="text-red-700 text-sm"
                  aria-label={`احذف ${item.name}`}
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
          <div className="flex justify-between items-center pt-4 border-t border-line mt-2">
            <span className="font-bold">الإجمالي</span>
            <span className="font-num text-xl font-medium text-pinedark">
              {toArabicNum(Math.round(totalPrice))} ج.م
            </span>
          </div>
          <button className="bg-pine text-white py-3.5 rounded-[10px] font-bold mt-4">
            إتمام الطلب
          </button>
        </div>
      )}
    </main>
  );
}
