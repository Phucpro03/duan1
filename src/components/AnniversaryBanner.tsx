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
          <p className="text-xs sm:text-[13px] uppercase tracking-[0.18em] text-[#8A1F26] font-semibold mb-2.5">
            Ưu đãi đặc biệt mùa cuối năm
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.8vw,3rem)] font-medium uppercase tracking-[0.04em] text-[#1A1512] leading-[1.15]">
            {BRAND.saleName}
            <br />
            <span className="italic font-semibold text-[#8A1F26] normal-case tracking-normal">
              {BRAND.saleDiscount}
            </span>
          </h2>
          <p className="mt-4 text-[15px] text-[#3C332C] leading-relaxed max-w-md">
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
              className="px-7 py-3.5 bg-[#1A1512] text-[#FAF8F4] text-[13px] uppercase tracking-[0.12em] font-semibold hover:bg-[#8A1F26] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Săn sale ngay</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
            <a
              href={BRAND.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-white border border-[#1A1512] text-[#1A1512] text-[13px] uppercase tracking-[0.12em] font-semibold hover:bg-[#F2ECE1] transition-colors"
            >
              Nhắn Zalo giữ mẫu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
