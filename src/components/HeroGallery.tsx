"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { BRAND, HERO_PRODUCTS } from "@/data/catalog";
import { formatVnd, getDiscountPercent } from "@/lib/format";
import { useCart } from "./CartContext";
import { ArrowLeftIcon, ArrowRightIcon, BagIcon, StarIcon } from "./Icons";

const SLOT_OFFSETS = [-2, -1, 0, 1, 2] as const;

export function HeroGallery() {
  const { openProduct, addToCart } = useCart();
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = HERO_PRODUCTS.length;
  const activeProduct = HERO_PRODUCTS[activeIndex];
  const activeDiscount = getDiscountPercent(
    activeProduct.price,
    activeProduct.originalPrice
  );
  const activeSavings = activeProduct.originalPrice
    ? Math.max(0, activeProduct.originalPrice - activeProduct.price)
    : 0;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 45) goPrev();
    else if (delta < -45) goNext();
    touchStartX.current = null;
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-5 sm:pt-6 pb-8 sm:pb-10 border-b border-[#DDD4C4]"
      style={{
        background:
          "radial-gradient(ellipse 68% 58% at 50% 48%, #F2EBDE 0%, #FAF7F2 50%, #FFFFFF 100%)",
      }}
    >
      {/* Unified compact editorial header + brand story + inline KPI stats */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-5 sm:mb-6">
        <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#7D5D1E] font-semibold">
          TP. Hồ Chí Minh · Hơn 10 năm · New In Mỗi Ngày
        </p>

        <h1 className="mt-1 font-serif text-[clamp(1.95rem,3.8vw,3.1rem)] font-medium tracking-[0.05em] uppercase text-[#1A1512] leading-[1.06]">
          BỘ SƯU TẬP VÁY NỮ ANNA
        </h1>

        <p className="mt-1.5 text-sm sm:text-[15px] text-[#3C332C] max-w-2xl mx-auto leading-snug">
          Thiết kế nữ tính, dễ mặc mỗi ngày —{" "}
          <span className="font-semibold text-[#1A1512]">freesize giá mềm</span>,
          chất vải đẹp và thử đồ mẫu thoải mái tại cửa hàng.
        </p>

        {/* Inline compact trust KPIs (merged from BrandStatement) */}
        <div className="mt-3.5 inline-flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-7 gap-y-2 px-4 sm:px-6 py-2 bg-white/85 border border-[#DDD4C4]">
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-xl sm:text-2xl font-bold text-[#1A1512] leading-none tabular-nums">
              {BRAND.followersLabel}
            </span>
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.06em] text-[#433A33] font-medium">
              Facebook
            </span>
          </div>

          <span className="hidden sm:inline-block w-px h-4 bg-[#C9BBA4]" aria-hidden="true" />

          <div className="flex items-center gap-1">
            <span className="font-serif text-xl sm:text-2xl font-bold text-[#1A1512] leading-none tabular-nums">
              {BRAND.googleRating}
            </span>
            <StarIcon className="w-4 h-4 text-[#B58225] -mt-0.5" />
            <span className="ml-0.5 text-[11px] sm:text-xs uppercase tracking-[0.06em] text-[#433A33] font-medium">
              {BRAND.googleReviewsCount} đánh giá Google
            </span>
          </div>

          <span className="hidden sm:inline-block w-px h-4 bg-[#C9BBA4]" aria-hidden="true" />

          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-xl sm:text-2xl font-bold text-[#1A1512] leading-none tabular-nums">
              {BRAND.storesCount}
            </span>
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.06em] text-[#433A33] font-medium">
              Cửa hàng TP. HCM
            </span>
          </div>
        </div>
      </div>

      {/* Normal-flow Flex Runway Row — ZERO absolute overlap at any viewport size */}
      <div
        className="relative max-w-[1680px] mx-auto px-3 sm:px-6 lg:px-10"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative flex items-center justify-center gap-3 sm:gap-5 lg:gap-6">
          {/* Left arrow button */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Xem sản phẩm nổi bật trước"
            className="hidden sm:flex shrink-0 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white border border-[#C9BBA4] text-[#1A1512] shadow-md items-center justify-center hover:bg-[#1A1512] hover:text-white hover:border-[#1A1512] transition-all cursor-pointer z-20"
          >
            <ArrowLeftIcon className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>

          {/* 5-card stepped gallery */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 lg:gap-6 min-w-0">
            {SLOT_OFFSETS.map((offset) => {
              const productIndex = (activeIndex + offset + total) % total;
              const product = HERO_PRODUCTS[productIndex];
              const isCenter = offset === 0;
              const isNear = Math.abs(offset) === 1;
              const discount = getDiscountPercent(
                product.price,
                product.originalPrice
              );

              const visibilityClass = isCenter
                ? "flex"
                : isNear
                  ? "hidden sm:flex"
                  : "hidden xl:flex";

              // Balanced so headline + KPIs + 5 cards + CTA ALL fit cleanly above the fold
              const widthClass = isCenter
                ? "w-[265px] sm:w-[295px] md:w-[320px] lg:w-[330px] xl:w-[345px] 2xl:w-[385px]"
                : isNear
                  ? "w-[165px] md:w-[195px] lg:w-[220px] xl:w-[235px] 2xl:w-[265px]"
                  : "w-[165px] 2xl:w-[205px]";

              return (
                <article
                  key={`${offset}-${product.id}`}
                  className={`${visibilityClass} ${widthClass} shrink-0 flex-col items-center transition-all duration-300 ${
                    isCenter
                      ? "z-20"
                      : isNear
                        ? "opacity-90 hover:opacity-100"
                        : "opacity-60 hover:opacity-90"
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      if (isCenter) openProduct(product);
                      else setActiveIndex(productIndex);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (isCenter) openProduct(product);
                        else setActiveIndex(productIndex);
                      }
                    }}
                    className={`group w-full bg-white cursor-pointer transition-all duration-300 ${
                      isCenter
                        ? "p-2.5 border border-[#C9B38A] shadow-[0_22px_50px_-20px_rgba(31,27,24,0.36),0_0_0_1px_rgba(181,148,78,0.18)]"
                        : "p-2 border border-[#DDD4C4] shadow-[0_12px_26px_-18px_rgba(31,27,24,0.22)] hover:border-[#C9B38A]"
                    }`}
                  >
                    <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F2ECE1]">
                      <Image
                        src={product.images[0]}
                        alt={`${product.name} — ${product.subtitle}`}
                        fill
                        sizes={
                          isCenter
                            ? "(max-width: 640px) 265px, (max-width: 1280px) 345px, 390px"
                            : "(max-width: 1280px) 220px, 265px"
                        }
                        priority={Math.abs(offset) <= 1}
                        className={`object-cover object-top transition-transform duration-700 ease-out ${
                          isCenter
                            ? "group-hover:scale-[1.03]"
                            : "group-hover:scale-[1.04]"
                        }`}
                      />

                      {/* Badges */}
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        {discount > 0 && (
                          <span className="px-2.5 py-0.5 bg-[#8A1F26] text-white text-[11px] uppercase tracking-[0.08em] font-semibold shadow-sm">
                            -{discount}%
                          </span>
                        )}
                        {product.isNew && isCenter && (
                          <span className="px-2.5 py-0.5 bg-[#1A1512] text-[#FAF8F4] text-[11px] uppercase tracking-[0.08em] font-medium">
                            New In
                          </span>
                        )}
                      </div>

                      {isCenter && (
                        <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 bg-white text-[#1A1512] border border-[#C9BBA4] text-[11px] uppercase tracking-[0.08em] font-semibold shadow-xs">
                          Freesize
                        </span>
                      )}

                      {!isCenter && (
                        <div className="absolute inset-0 bg-[#FAF8F4]/10 group-hover:bg-transparent transition-colors duration-300" />
                      )}
                    </div>
                  </div>

                  {/* Minimal caption under adjacent cards only */}
                  {isNear && (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(productIndex)}
                      className="mt-2 text-center cursor-pointer"
                    >
                      <p className="text-xs sm:text-[13px] uppercase tracking-[0.08em] text-[#1A1512] font-semibold hover:text-[#8A1F26] transition-colors truncate max-w-[220px]">
                        {product.name}
                      </p>
                      <p className="text-xs sm:text-[13px] text-[#433A33] font-medium tabular-nums mt-0.5">
                        {formatVnd(product.price)}
                      </p>
                    </button>
                  )}
                </article>
              );
            })}
          </div>

          {/* Right arrow button */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Xem sản phẩm nổi bật tiếp theo"
            className="hidden sm:flex shrink-0 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white border border-[#C9BBA4] text-[#1A1512] shadow-md items-center justify-center hover:bg-[#1A1512] hover:text-white hover:border-[#1A1512] transition-all cursor-pointer z-20"
          >
            <ArrowRightIcon className="w-4 h-4 lg:w-5 lg:h-5" />
          </button>
        </div>

        {/* Active Spotlight Product Details & Direct Buy CTA */}
        <div
          key={activeProduct.id}
          className="mt-4 sm:mt-5 max-w-2xl mx-auto text-center px-2 animate-scale-in"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#7D5D1E] font-semibold">
            {activeProduct.collectionTag} · {activeProduct.color} · {activeProduct.occasion}
          </p>

          <h2 className="mt-1 font-serif text-2xl sm:text-[34px] font-semibold uppercase tracking-[0.05em] text-[#1A1512] leading-tight">
            {activeProduct.name}
          </h2>

          <p className="mt-0.5 text-sm text-[#433A33]">
            {activeProduct.subtitle}
          </p>

          {/* Price Highlight */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 tabular-nums">
            <span className="font-serif text-2xl sm:text-[30px] font-bold text-[#8A1F26] leading-none">
              {formatVnd(activeProduct.price)}
            </span>
            {activeProduct.originalPrice && (
              <span className="text-sm sm:text-[15px] line-through text-[#62574E]">
                {formatVnd(activeProduct.originalPrice)}
              </span>
            )}
            {activeSavings > 0 && (
              <span className="px-2.5 py-0.5 bg-[#8A1F26]/12 text-[#8A1F26] text-xs font-semibold tracking-wide rounded-xs">
                -{activeDiscount}% · Tiết kiệm {formatVnd(activeSavings)}
              </span>
            )}
          </div>

          {/* Direct Buy & Detail Actions */}
          <div className="mt-3.5 flex items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Mẫu trước"
              className="sm:hidden w-10 h-10 rounded-full bg-white border border-[#C9BBA4] text-[#1A1512] flex items-center justify-center cursor-pointer"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => addToCart(activeProduct, 1)}
              className="h-10 sm:h-11 px-6 sm:px-8 bg-[#1A1512] text-[#FAF8F4] text-xs sm:text-[13px] uppercase tracking-[0.12em] font-semibold hover:bg-[#8A1F26] transition-colors inline-flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <BagIcon className="w-4 h-4" />
              <span>Thêm vào giỏ</span>
            </button>

            <button
              type="button"
              onClick={() => openProduct(activeProduct)}
              className="h-10 sm:h-11 px-5 sm:px-7 bg-white border border-[#1A1512] text-[#1A1512] text-xs sm:text-[13px] uppercase tracking-[0.12em] font-semibold hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              Xem chi tiết
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Mẫu tiếp"
              className="sm:hidden w-10 h-10 rounded-full bg-white border border-[#C9BBA4] text-[#1A1512] flex items-center justify-center cursor-pointer"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dots & Counter */}
        <div className="mt-4 flex items-center justify-center gap-2.5">
          {HERO_PRODUCTS.map((product, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Chọn ${product.name}`}
                aria-current={isCurrent ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? "w-8 bg-[#8A1F26]"
                    : "w-2 bg-[#C9BBA4] hover:bg-[#7D5D1E]"
                }`}
              />
            );
          })}
          <span className="ml-2 text-xs font-medium tracking-[0.1em] text-[#433A33] tabular-nums">
            0{activeIndex + 1} / 0{total}
          </span>
        </div>
      </div>
    </section>
  );
}
