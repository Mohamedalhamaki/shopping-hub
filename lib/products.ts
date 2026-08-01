// ملف بيانات المنتجات
// ده المكان الوحيد اللي هتضيف/تعدل منه المنتجات دلوقتي.
// لما توسّع المشروع، هتستبدل هذا الملف بقراءة من قاعدة بيانات (مثلاً Supabase)
// من غير ما تغيّر أي كود تاني في الموقع - لأن باقي الصفحات بتستدعي getProducts() بس.

export type Product = {
  id: string;
  name: string;
  category: "marble" | "wood" | "geo" | "kids" | "plain";
  categoryLabel: string;
  place: string;
  material: string;
  size: string;
  pricePerM2: number;
  badge?: string;
  swatch: "m-marble" | "m-oak" | "m-geo" | "m-walnut";
};

const products: Product[] = [
  {
    id: "carrara-marble",
    name: "بديل سجاد رخامي كرارا",
    category: "marble",
    categoryLabel: "رخامي",
    place: "غرف المعيشة",
    material: "PVC مضاد للماء",
    size: "٢ م عرض / بالمتر",
    pricePerM2: 180,
    badge: "الأكثر مبيعًا",
    swatch: "m-marble"
  },
  {
    id: "light-oak",
    name: "بديل سجاد خشبي بلوط فاتح",
    category: "wood",
    categoryLabel: "خشبي",
    place: "غرف النوم",
    material: "فينيل سهل التنظيف",
    size: "رول كامل ٥ م",
    pricePerM2: 150,
    badge: "جديد",
    swatch: "m-oak"
  },
  {
    id: "grey-geo",
    name: "بديل سجاد هندسي رمادي",
    category: "geo",
    categoryLabel: "هندسي",
    place: "الممرات",
    material: "مضاد للانزلاق",
    size: "مقاسات جاهزة",
    pricePerM2: 130,
    badge: "خصم ١٥٪",
    swatch: "m-geo"
  },
  {
    id: "dark-walnut",
    name: "بديل سجاد جوزي غامق",
    category: "wood",
    categoryLabel: "خشبي",
    place: "المكاتب",
    material: "عازل للرطوبة",
    size: "تفصيل حسب الطلب",
    pricePerM2: 165,
    swatch: "m-walnut"
  },
  {
    id: "grey-marble",
    name: "بديل سجاد رخامي رمادي",
    category: "marble",
    categoryLabel: "رخامي",
    place: "الحمامات",
    material: "مضاد للماء",
    size: "بالمتر",
    pricePerM2: 190,
    swatch: "m-marble"
  },
  {
    id: "plain-beige",
    name: "بديل سجاد سادة بيج",
    category: "plain",
    categoryLabel: "سادة",
    place: "غرف الأطفال",
    material: "إسفنج مريح",
    size: "رول كامل",
    pricePerM2: 110,
    badge: "اقتصادي",
    swatch: "m-oak"
  },
  {
    id: "islamic-geo",
    name: "بديل سجاد هندسي إسلامي",
    category: "geo",
    categoryLabel: "هندسي",
    place: "المساجد",
    material: "PVC ثقيل",
    size: "مقاسات جاهزة",
    pricePerM2: 210,
    swatch: "m-geo"
  },
  {
    id: "kids-color",
    name: "بديل سجاد أطفال ملون",
    category: "kids",
    categoryLabel: "أطفال",
    place: "غرف الأطفال",
    material: "إسفنج آمن",
    size: "بالمتر",
    pricePerM2: 140,
    badge: "جديد",
    swatch: "m-walnut"
  }
];

// دالة بترجع كل المنتجات - لاحقًا ممكن تتحول لدالة async بتجيب من قاعدة بيانات
export function getProducts(): Product[] {
  return products;
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
