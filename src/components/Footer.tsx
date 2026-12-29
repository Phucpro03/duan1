"use client";

import React from "react";
import Image from "next/image";
import { BRAND, STORES, type ProductCategory } from "@/data/catalog";
import { FacebookIcon, MessengerIcon, StarIcon } from "./Icons";

interface FooterProps {
  onSelectCategory: (category: ProductCategory | "all" | "new-in") => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-[#FAF8F4] border-t border-[#E6DFD3] pt-14 sm:pt-18 pb-10 px-4 sm:px-8 lg:px-12">
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#E6DFD3]">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="relative w-9 h-9 rounded-full overflow-hidden border border-[#E6DFD3] bg-white shrink-0">
                <Image
                  src={BRAND.logo}
                  alt="Logo ANNA clothing"
                  fill
                  sizes="36px"
                  className="object-cover scale-105"
                />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl tracking-[0.18em] uppercase text-[#1F1B18]">
                  {BRAND.shortName}
                </span>
                <span className="text-[8px] tracking-[0.26em] uppercase text-[#6F665D] mt-0.5">
                  clothing
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#6F665D] font-light leading-relaxed">
              Thương hiệu thời trang nữ freesize tại TP. HCM. Nữ tính, ngọt ngào,
              giá dễ chịu và luôn có mẫu mới mỗi ngày.
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook ANNA clothing"
                className="w-8 h-8 border border-[#D8CFC0] flex items-center justify-center text-[#1F1B18] hover:bg-[#1F1B18] hover:text-white hover:border-[#1F1B18] transition-colors"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND.messengerUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nhắn Messenger ANNA clothing"
                className="w-8 h-8 border border-[#D8CFC0] flex items-center justify-center text-[#1F1B18] hover:bg-[#1F1B18] hover:text-white hover:border-[#1F1B18] transition-colors"
              >
                <MessengerIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat Zalo ANNA clothing"
                className="h-8 px-2.5 border border-[#D8CFC0] flex items-center justify-center text-[10px] font-semibold tracking-wide text-[#1F1B18] hover:bg-[#8E2A2F] hover:text-white hover:border-[#8E2A2F] transition-colors"
              >
                Zalo
              </a>
            </div>
          </div>

          {/* Col 2: Catalogue */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.16em] font-medium text-[#1F1B18] mb-4">
              Danh mục
            </h3>
            <ul className="space-y-2.5 text-xs text-[#6F665D] font-light">
              {[
                { label: "Tất cả sản phẩm", key: "all" as const },
                { label: "Hàng mới (New In)", key: "new-in" as const },
                { label: "Đầm & Váy freesize", key: "dam" as const },
                { label: "Set bộ & Áo kiểu", key: "set" as const },
                { label: "Áo dài cách tân", key: "ao-dai" as const },
              ].map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.key)}
                    className="hover:text-[#8E2A2F] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Stores */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.16em] font-medium text-[#1F1B18] mb-4">
              3 Cửa hàng
            </h3>
            <ul className="space-y-2.5 text-xs text-[#6F665D] font-light">
              {STORES.map((store) => (
                <li key={store.id}>
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8E2A2F] transition-colors leading-relaxed block"
                  >
                    {store.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Support */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.16em] font-medium text-[#1F1B18] mb-4">
              Hỗ trợ khách hàng
            </h3>
            <ul className="space-y-2.5 text-xs text-[#6F665D] font-light">
              <li>
                <a
                  href={`tel:${BRAND.hotlineRaw}`}
                  className="hover:text-[#8E2A2F] transition-colors"
                >
                  Hotline / Zalo: {BRAND.hotlineDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8E2A2F] transition-colors"
                >
                  Tư vấn nhanh qua Messenger
                </a>
              </li>
              <li>
                <a
                  href={BRAND.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8E2A2F] transition-colors"
                >
                  Giữ mẫu tại shop qua Zalo
                </a>
              </li>
              <li>
                <a
                  href="#stores"
                  className="hover:text-[#8E2A2F] transition-colors"
                >
                  Thử đồ mẫu, lấy đồ mới
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Community & Trust */}
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.16em] font-medium text-[#1F1B18] mb-4">
              Cộng đồng
            </h3>
            <div className="p-4 bg-white border border-[#E6DFD3]">
              <div className="flex items-center gap-1 text-[#B5944E]">
                {[0, 1, 2, 3].map((i) => (
                  <StarIcon key={i} className="w-3.5 h-3.5" />
                ))}
                <StarIcon className="w-3.5 h-3.5 opacity-40" />
                <span className="ml-1.5 text-xs font-medium text-[#1F1B18]">
                  {BRAND.googleRating}/5
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-[#6F665D] font-light">
                {BRAND.googleReviewsCount} đánh giá thực tế trên Google Maps
              </p>
              <a
                href={BRAND.googleMapsMainUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-block text-[10px] uppercase tracking-[0.14em] text-[#8E2A2F] underline underline-offset-4"
              >
                Xem đánh giá
              </a>
            </div>
            <p className="mt-3 text-[11px] text-[#6F665D] font-light">
              Facebook:{" "}
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1F1B18] font-medium hover:text-[#8E2A2F]"
              >
                {BRAND.followersLabel} followers
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#8C8277]">
          <p>© 2026 ANNA clothing. TP. Hồ Chí Minh.</p>
          <p>
            Liên hệ: {BRAND.contactPerson} · Hotline {BRAND.hotlineDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
