"use client";

import { useState } from "react";

function toArabicNum(n: number | string) {
  const arNums = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(n).replace(/[0-9]/g, (d) => arNums[parseInt(d)]);
}

const designs = [
  { label: "رخامي — ١٨٠ ج.م / م²", rate: 180 },
  { label: "خشبي — ١٥٠ ج.م / م²", rate: 150 },
  { label: "هندسي — ١٣٠ ج.م / م²", rate: 130 },
  { label: "سادة — ١١٠ ج.م / م²", rate: 110 }
];

export default function AreaCalculator() {
  const [len, setLen] = useState(4);
  const [wid, setWid] = useState(3);
  const [rate, setRate] = useState(designs[0].rate);

  const area = len * wid;
  const price = area * rate;

  return (
    <section id="calculator" className="py-10">
      <div className="max-w-[1180px] mx-auto px-7">
        <div className="bg-pine rounded-[20px] overflow-hidden grid md:grid-cols-2">
          <div className="p-10 text-[#EFE9DC]">
            <span className="inline-flex bg-white/10 text-[#F3E4CE] text-xs font-bold px-3.5 py-1.5 rounded-full mb-3 font-num">
              أداة سريعة
            </span>
            <h2 className="text-white font-display text-2xl mb-3">احسب مساحتك واعرف السعر التقديري</h2>
            <p className="text-[#D9D2C2] text-sm leading-[1.9] max-w-[400px]">
              دخّل طول وعرض الأوضة بالمتر، واختار التصميم اللي عجبك، وهنحسبلك المساحة والسعر التقريبي فورًا.
            </p>
          </div>
          <div className="bg-card p-9">
            <div className="grid grid-cols-2 gap-3.5 mb-4">
              <div>
                <label className="block text-xs text-taupe mb-1.5 font-medium">الطول (متر)</label>
                <input
                  type="number"
                  value={len}
                  min={0}
                  step={0.1}
                  onChange={(e) => setLen(parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-[9px] border border-line bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-taupe mb-1.5 font-medium">العرض (متر)</label>
                <input
                  type="number"
                  value={wid}
                  min={0}
                  step={0.1}
                  onChange={(e) => setWid(parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-[9px] border border-line bg-white text-sm"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-xs text-taupe mb-1.5 font-medium">التصميم</label>
              <select
                onChange={(e) => setRate(parseFloat(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-[9px] border border-line bg-white text-sm"
              >
                {designs.map((d) => (
                  <option key={d.label} value={d.rate}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="bg-brasstint rounded-xl px-4.5 py-4 flex justify-between items-center">
              <span className="text-[13px] text-brassdark font-medium">
                المساحة {toArabicNum(area.toFixed(1))} م² · السعر التقديري
              </span>
              <b className="font-num text-xl text-brassdark">{toArabicNum(Math.round(price))} ج.م</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
