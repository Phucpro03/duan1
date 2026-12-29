"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { HERO_PRODUCTS, type Product } from "@/data/catalog";
import { formatVnd, getDiscountPercent } from "@/lib/format";
import { useCart } from "./CartContext";
import { ArrowLeftIcon, ArrowRightIcon } from "./Icons";

export function HeroGallery() {
  const { openProduct, addToCart } = useCart();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const cardStep = Math.max(260, el.clientWidth / 4);
    el.scrollBy({
      left: direction === "right" ? cardStep : -cardStep,
      behavior: "smooth",
    });
    setActiveIndex((prev) =>
      direction === "right"
        ? Math.min(HERO_PRODUCTS.length - 1, prev + 1)
        : Math.max(0, prev - 1)
    );
  };

  const handleCardOpen = (product: Product) => {
    openProduct(product);
  };

  return (
    <section
      id="top"
      className="relative pt-10 sm:pt-14 pb-10 sm:pb-14 bg-[#FFFFFF] border-b border-[#EFEAE0]"
    >
      {/* Centered majestic serif display headline (echoing ANTIQUE NFT MARKET) */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-9 sm:mb-12">
        <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#B5944E] mb-3 font-medium">
          TP. Hồ Chí Minh · Est. 10+ Years
        </p>
        <h1 className="font-serif text-[clamp(2.15rem,5vw,3.9rem)] font-normal tracking-[0.06em] uppercase text-[#1F1B18] leading-[1.08]">
          BỘ SƯU TẬP VÁY NỮ ANNA
        </h1>
        <p className="mt-3 text-xs sm:text-sm text-[#6F665D] max-w-xl mx-auto font-light leading-relaxed">
          Đầm dự tiệc, váy xòe freesize, set bộ ngọt ngào &amp; áo dài cách tân —
          mẫu mới cập nhật gần như mỗi ngày.
        </p>
      </div>

      {/* Horizontal peeking 5-column archival framed gallery */}
      <div className="relative">
        <div
          ref={trackRef}
          className="no-scrollbar flex gap-4 sm:gap-6 lg:gap-7 overflow-x-auto snap-x snap-mandatory px-4 sm:px-8 lg:px-10 pb-2 scroll-smooth"
        >
          {HERO_PRODUCTS.map((product, idx) => {
            const discount = getDiscountPercent(
              product.price,
              product.originalPrice
            );
            return (
              <article
                key={product.id}
                className="group snap-start shrink-0 w-[68vw] sm:w-[38vw] md:w-[29vw] lg:w-[21vw] xl:w-[19.5vw] flex flex-col items-center"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCardOpen(product)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCardOpen(product);
                    }
                  }}
                  className="gallery-frame w-full p-2.5 sm:p-3 cursor-pointer"
                >
                  <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F3EEE5]">
                    <Image
                      src={product.images[0]}
                      alt={`${product.name} — ${product.subtitle}`}
                      fill
                      sizes="(max-width: 640px) 68vw, (max-width: 1024px) 30vw, 22vw"
                      priority={idx < 4}
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    {discount > 0 && (
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#8E2A2F] text-white text-[9px] uppercase tracking-[0.14em] font-medium">
                        -{discount}%
                      </span>
                    )}
                    {product.isNew && discount === 0 && (
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#1F1B18]/85 text-[#FAF8F4] text-[9px] uppercase tracking-[0.14em]">
                        New In
                      </span>
                    )}

                    {/* Quick add hover bar */}
                    <div className="absolute inset-x-0 bottom-0 p-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-[#1F1B18]/65 to-transparent flex justify-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product, 1);
                        }}
                        className="px-4 py-1.5 bg-[#FFFFFF] text-[#1F1B18] text-[10px] uppercase tracking-[0.14em] hover:bg-[#8E2A2F] hover:text-white transition-colors cursor-pointer"
                      >
                        Thêm vào giỏ
                      </button>
                    </div>
                  </div>
                </div>

                {/* Minimalist centered title & price (exact match to reference) */}
                <button
                  type="button"
                  onClick={() => handleCardOpen(product)}
                  className="mt-4 text-center cursor-pointer group/title"
                >
                  <h2 className="text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#1F1B18] font-medium group-hover/title:text-[#8E2A2F] transition-colors">
                    {product.name}
                  </h2>
                  <div className="mt-1 flex items-center justify-center gap-2 text-[11px] tabular-nums">
                    <span className="font-medium text-[#1F1B18]">
                      {formatVnd(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="line-through text-[#9A9188] text-[10px]">
                        {formatVnd(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Centered split arrow controls (matching the reference's ← | →) */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => scrollByCard("left")}
            className="p-2 text-[#6F665D] hover:text-[#1F1B18] transition-colors cursor-pointer"
            aria-label="Xem mẫu trước"
          >
            <ArrowLeftIcon className="w-6 h-6" />
          </button>
          <span className="w-px h-5 bg-[#DCD3C4]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => scrollByCard("right")}
            className="p-2 text-[#6F665D] hover:text-[#1F1B18] transition-colors cursor-pointer"
            aria-label="Xem mẫu tiếp theo"
          >
            <ArrowRightIcon className="w-6 h-6" />
          </button>
        </div>

        <span className="sr-only">Đang xem slide {activeIndex + 1}</span>
      </div>
    </section>
  );
}
