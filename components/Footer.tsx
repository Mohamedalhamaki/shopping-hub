export default function Footer() {
  return (
    <footer className="bg-ink text-[#D8D3C7] mt-8">
      <div className="max-w-[1180px] mx-auto px-7 grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
        <div>
          <h4 className="text-white text-[14.5px] mb-3">Shopping Hub</h4>
          <p className="text-[13px] leading-[1.8] text-[#AFA99A]">
            منصة متخصصة في بديل السجاد والأدوات المنزلية والديكور العصري، بخامات مضمونة وتوصيل لكل محافظات مصر.
          </p>
        </div>
        <div>
          <h4 className="text-white text-[14.5px] mb-3">تسوّق</h4>
          <ul className="flex flex-col gap-2 text-[13.5px]">
            <li>بديل السجاد</li>
            <li>الأدوات المنزلية</li>
            <li>الديكورات</li>
            <li>العروض</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-[14.5px] mb-3">خدمة العملاء</h4>
          <ul className="flex flex-col gap-2 text-[13.5px]">
            <li>تتبع الطلب</li>
            <li>سياسة الاستبدال</li>
            <li>تواصل معنا</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-[14.5px] mb-3">الشحن عبر</h4>
          <ul className="flex flex-col gap-2 text-[13.5px]">
            <li>بوسطة (Bosta)</li>
            <li>مايلرز (Mylers)</li>
            <li>أرامكس</li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1180px] mx-auto px-7 border-t border-[#3A3730] py-4 text-xs text-taupe flex justify-between">
        <span>© ٢٠٢٦ Shopping Hub</span>
        <span>صُنع بفخر للسوق المصري</span>
      </div>
    </footer>
  );
}
