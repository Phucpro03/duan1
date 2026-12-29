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
          <h2 className="font-serif text-[clamp(1.9rem,3.6vw,2.85rem)] font-medium uppercase tracking-[0.06em] text-[#1A1512]">
            Bộ sưu tập nổi bật
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-[#433A33]">
            Chạm vào từng dòng sản phẩm để xem ngay các thiết kế đang có sẵn tại cửa hàng
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
          {COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onSelectCategory(col.category)}
              className="group text-center flex flex-col items-center cursor-pointer"
            >
              <div className="gallery-frame w-full p-2.5 sm:p-3">
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F2ECE1]">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    sizes="(max-width: 768px) 46vw, 23vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-[#1A1512]/0 group-hover:bg-[#1A1512]/12 transition-colors duration-300" />
                </div>
              </div>

              <h3 className="mt-4 text-sm sm:text-[15px] uppercase tracking-[0.1em] text-[#1A1512] font-semibold group-hover:text-[#8A1F26] transition-colors">
                {col.title}
              </h3>
              <p className="mt-1 text-[13px] text-[#433A33] hidden sm:block">
                {col.subtitle}
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.1em] font-semibold text-[#7D5D1E] group-hover:text-[#8A1F26] transition-colors">
                {col.countLabel}
                <ArrowRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
