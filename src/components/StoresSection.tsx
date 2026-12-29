"use client";

import React, { useState } from "react";
import { BRAND, STORES } from "@/data/catalog";
import { ClockIcon, ExternalLinkIcon, MapPinIcon, PhoneIcon } from "./Icons";

export function StoresSection() {
  const [selectedId, setSelectedId] = useState(STORES[0].id);
  const activeStore = STORES.find((s) => s.id === selectedId) ?? STORES[0];

  return (
    <section
      id="stores"
      className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#FFFFFF]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs sm:text-[13px] uppercase tracking-[0.18em] font-semibold text-[#7D5D1E] mb-2">
            TP. Hồ Chí Minh · Thử đồ trực tiếp
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,2.85rem)] font-medium uppercase tracking-[0.06em] text-[#1A1512]">
            Hệ thống 3 cửa hàng ANNA
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-[#433A33]">
            Ghé thử đồ mẫu thoải mái và nhận ngay sản phẩm mới nguyên tag khi thanh toán
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          {/* Store list */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {STORES.map((store, idx) => {
              const isSelected = store.id === activeStore.id;
              return (
                <div
                  key={store.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedId(store.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(store.id);
                    }
                  }}
                  className={`p-5 border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#FAF8F4] border-[#1F1B18] shadow-sm"
                      : "bg-[#FFFFFF] border-[#E6DFD3] hover:border-[#B5944E]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#7D5D1E] font-semibold">
                        Chi nhánh 0{idx + 1} · {store.district}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1A1512]">
                        {store.name}
                      </h3>
                    </div>
                    {isSelected && (
                      <span className="px-2.5 py-1 bg-[#8A1F26] text-white text-[11px] uppercase tracking-[0.08em] font-semibold shrink-0">
                        Đang xem
                      </span>
                    )}
                  </div>

                  <div className="mt-3 space-y-2 text-sm text-[#2F2822]">
                    <p className="flex items-start gap-2">
                      <MapPinIcon className="w-4 h-4 text-[#8A1F26] shrink-0 mt-0.5" />
                      <span>{store.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <ClockIcon className="w-4 h-4 text-[#7D5D1E] shrink-0" />
                      <span>{store.hours}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <PhoneIcon className="w-4 h-4 text-[#7D5D1E] shrink-0" />
                      <a
                        href={`tel:${BRAND.hotlineRaw}`}
                        onClick={(e) => e.stopPropagation()}
                        className="hover:text-[#8A1F26] transition-colors font-semibold"
                      >
                        {store.phone}
                      </a>
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-[#DDD4C4] flex items-center justify-between gap-3">
                    <span className="text-[13px] text-[#433A33] italic">
                      {store.note}
                    </span>
                    <a
                      href={store.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.08em] font-semibold text-[#1A1512] hover:text-[#8A1F26] whitespace-nowrap shrink-0 underline underline-offset-4"
                    >
                      Chỉ đường
                      <ExternalLinkIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Google Map embed */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="gallery-frame p-2.5 flex-1 flex flex-col min-h-[360px]">
              <iframe
                key={activeStore.id}
                src={activeStore.embedUrl}
                title={`Bản đồ ${activeStore.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[340px] border-0 bg-[#F3EEE5]"
                allowFullScreen
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#433A33]">
              <span>
                Đang hiển thị:{" "}
                <strong className="text-[#1A1512] font-semibold">
                  {activeStore.address}
                </strong>
              </span>
              <a
                href={activeStore.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8A1F26] font-semibold hover:underline underline-offset-4 inline-flex items-center gap-1"
              >
                Mở trên Google Maps
                <ExternalLinkIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
