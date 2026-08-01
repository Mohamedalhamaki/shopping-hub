import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import AreaCalculator from "@/components/AreaCalculator";
import { getProducts } from "@/lib/products";

export default function HomePage() {
  const products = getProducts();

  return (
    <main>
      <Hero />
      <div className="bg-pine text-[#EFE9DC]">
        <div className="max-w-[1180px] mx-auto px-7 flex flex-wrap justify-between gap-2.5 py-4 text-[13px]">
          <span><b className="text-brass">مضاد للماء</b> ١٠٠٪</span>
          <span><b className="text-brass">سهل التركيب</b> بدون مسامير</span>
          <span><b className="text-brass">استبدال مجاني</b> خلال ١٤ يوم</span>
          <span><b className="text-brass">دفع مرن</b> عند الاستلام أو أونلاين</span>
        </div>
      </div>
      <ProductGrid products={products} />
      <AreaCalculator />
    </main>
  );
}
