import React from "react";
import { TRUST_STRIP_ITEMS } from "@/data/catalog";

export function TrustStrip() {
  return (
    <section
      aria-label="Điểm nổi bật thương hiệu"
      className="py-10 sm:py-12 px-4 sm:px-8 bg-[#FAF8F4] border-y border-[#E6DFD3]"
    >
      <div className="max-w-[1320px] mx-auto flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-4">
        {TRUST_STRIP_ITEMS.map((item) => (
          <span
            key={item}
            className="font-serif text-sm sm:text-base lg:text-lg tracking-[0.14em] uppercase text-[#9A9085] hover:text-[#1F1B18] transition-colors select-none"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
