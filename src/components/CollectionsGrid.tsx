"use client";

import React from "react";
import Image from "next/image";
import { COLLECTIONS, type ProductCategory } from "@/data/catalog";
import { ArrowRightIcon } from "./Icons";

interface CollectionsGridProps {
  onSelectCategory: (category: ProductCategory | "all" | "new-in") => void;
}

export function CollectionsGrid({ onSelectCategory }: CollectionsGridProps) {
  return (
    <section
      id="collections"
      className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-[#FAF8F4]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-serif text-[clamp(1.65rem,3.4vw,2.45rem)] font-normal uppercase tracking-[0.08em] text-[#1F1B18]">
            Bộ sưu tập nổi bật
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6F665D] font-light">
            Chạm vào từng dòng sản phẩm để xem ngay các thiết kế đang có sẵn tại cửa hàng
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
          {COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onSelectCategory(col.category)}
              className="group text-center flex flex-col items-center cursor-pointer"
            >
              <div className="gallery-frame w-full p-2.5 sm:p-3">
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F3EEE5]">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    sizes="(max-width: 768px) 46vw, 23vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-[#1F1B18]/0 group-hover:bg-[#1F1B18]/12 transition-colors duration-300" />
                </div>
              </div>

              <h3 className="mt-4 text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#1F1B18] font-medium group-hover:text-[#8E2A2F] transition-colors">
                {col.title}
              </h3>
              <p className="mt-1 text-[11px] text-[#6F665D] font-light hidden sm:block">
                {col.subtitle}
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#B5944E] group-hover:text-[#8E2A2F] transition-colors">
                {col.countLabel}
                <ArrowRightIcon className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
