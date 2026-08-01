export default function Hero() {
  return (
    <section className="py-14">
      <div className="max-w-[1180px] mx-auto px-7 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-flex bg-pinetint text-pinedark text-xs font-bold px-3.5 py-1.5 rounded-full mb-4 font-num">
            قسم بديل السجاد
          </span>
          <h1 className="font-display text-[38px] md:text-[44px] leading-[1.28] mb-4">
            أرضية بيتك تستاهل تبقى <span className="text-brassdark">فخمة وعملية</span>
          </h1>
          <p className="text-inksoft leading-[1.9] max-w-[480px] mb-6">
            بديل سجاد PVC وفينيل مقاوم للماء والانزلاق، بتصاميم رخامي وخشبي وهندسي،
            بمقاسات جاهزة أو تفصيل حسب مساحتك، وتوصيل لكل المحافظات.
          </p>
          <div className="flex gap-3">
            <a href="#products" className="bg-pine text-white px-6 py-3.5 rounded-[10px] text-sm font-bold">
              تسوّق التشكيلة
            </a>
            <a href="#calculator" className="border-[1.5px] border-ink px-6 py-3.5 rounded-[10px] text-sm font-bold">
              احسب مساحتك
            </a>
          </div>
        </div>
        <div className="hidden md:grid grid-cols-2 gap-4">
          <div className="m-marble h-40 rounded-2xl border-4 border-card shadow-lg" />
          <div className="m-oak h-40 rounded-2xl border-4 border-card shadow-lg mt-8" />
          <div className="m-geo h-40 rounded-2xl border-4 border-card shadow-lg" />
          <div className="m-walnut h-40 rounded-2xl border-4 border-card shadow-lg mt-8" />
        </div>
      </div>
    </section>
  );
}
