"use client";

import React from "react";
import Image from "next/image";
import { BRAND, type ProductCategory } from "@/data/catalog";
import { SaleCountdown } from "./SaleCountdown";
import { ArrowRightIcon } from "./Icons";

interface AnniversaryBannerProps {
  onSelectCategory: (category: ProductCategory | "all" | "new-in") => void;
}

export function AnniversaryBanner({ onSelectCategory }: AnniversaryBannerProps) {
  return (
    <section className="py-16 sm:py-22 px-4 sm:px-8 lg:px-12 bg-[#F3EEE5]/70 border-b border-[#E6DFD3]">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Official 10 Year Anniversary Banner in crisp gallery frame */}
        <div className="lg:col-span-7">
          <div className="gallery-frame p-2.5 sm:p-3.5">
            <div className="relative w-full aspect-[1640/924] overflow-hidden bg-[#FDF6F2]">
              <Image
                src={BRAND.anniversaryBanner}
                alt="ANNA clothing — Kỷ niệm 10 năm thương hiệu"
                fill
                sizes="(max-width: 1024px) 95vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* End of Season Sale campaign copy + live countdown */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#8E2A2F] font-medium mb-2.5">
            Ưu đãi đặc biệt mùa cuối năm
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3.6vw,2.75rem)] font-normal uppercase tracking-[0.05em] text-[#1F1B18] leading-[1.15]">
            {BRAND.saleName}
            <br />
            <span className="italic text-[#8E2A2F] normal-case tracking-normal">
              {BRAND.saleDiscount}
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-[#6F665D] leading-relaxed font-light max-w-md">
            Nhân dịp kỷ niệm 10 năm hành trình đồng hành cùng phái đẹp TP. HCM,
            ANNA dành tặng ưu đãi đến 20% cho hàng loạt thiết kế đầm tiệc, váy
            xòe, set bộ và áo dài cách tân mới nhất.
          </p>

          <div className="mt-6">
            <SaleCountdown variant="banner" />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectCategory("new-in")}
              className="px-7 py-3 bg-[#1F1B18] text-[#FAF8F4] text-[11px] uppercase tracking-[0.16em] hover:bg-[#8E2A2F] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Săn sale ngay</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </button>
            <a
              href={BRAND.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-[#1F1B18]/30 text-[#1F1B18] text-[11px] uppercase tracking-[0.14em] hover:border-[#1F1B18] transition-colors"
            >
              Nhắn Zalo giữ mẫu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
