"use client";

import React from "react";
import Image from "next/image";
import type { Product } from "@/data/catalog";
import { formatVnd, getDiscountPercent } from "@/lib/format";
import { useCart } from "./CartContext";
import { BagIcon } from "./Icons";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openProduct } = useCart();
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const secondaryImage = product.images[1];

  return (
    <article className="group flex flex-col">
      <div
        role="button"
        tabIndex={0}
        onClick={() => openProduct(product)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProduct(product);
          }
        }}
        className="gallery-frame p-2 sm:p-2.5 cursor-pointer"
      >
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F2ECE1]">
          <Image
            src={product.images[0]}
            alt={`${product.name} — ${product.subtitle}`}
            fill
            sizes="(max-width: 640px) 47vw, (max-width: 1024px) 31vw, 23vw"
            className={`object-cover object-top transition-all duration-700 ease-out ${
              secondaryImage
                ? "group-hover:opacity-0"
                : "group-hover:scale-[1.04]"
            }`}
          />
          {secondaryImage && (
            <Image
              src={secondaryImage}
              alt={`${product.name} — góc chụp khác`}
              fill
              sizes="(max-width: 640px) 47vw, (max-width: 1024px) 31vw, 23vw"
              className="object-cover object-top opacity-0 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-out"
            />
          )}

          {/* High-contrast Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
            {discount > 0 && (
              <span className="px-2.5 py-0.5 bg-[#8A1F26] text-white text-[11px] uppercase tracking-[0.08em] font-semibold shadow-sm">
                -{discount}%
              </span>
            )}
            {product.isNew && (
              <span className="px-2.5 py-0.5 bg-[#1A1512] text-[#FAF8F4] text-[11px] uppercase tracking-[0.08em] font-medium">
                New In
              </span>
            )}
          </div>

          {/* Quick action bar */}
          <div className="absolute inset-x-0 bottom-0 p-2.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-[#1A1512]/78 via-[#1A1512]/40 to-transparent flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, 1);
              }}
              className="flex-1 py-2.5 px-3 bg-[#FFFFFF] text-[#1A1512] text-xs uppercase tracking-[0.08em] font-semibold hover:bg-[#8A1F26] hover:text-white transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <BagIcon className="w-4 h-4" />
              <span>Thêm giỏ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Product meta */}
      <div className="mt-3.5 text-center flex flex-col flex-1 justify-between px-1">
        <div>
          <p className="text-xs uppercase tracking-[0.1em] font-semibold text-[#7D5D1E]">
            {product.collectionTag} · Freesize
          </p>
          <button
            type="button"
            onClick={() => openProduct(product)}
            className="mt-1 text-[15px] sm:text-base uppercase tracking-[0.06em] text-[#1A1512] font-semibold hover:text-[#8A1F26] transition-colors cursor-pointer"
          >
            {product.name}
          </button>
          <p className="mt-0.5 text-[13px] text-[#433A33] line-clamp-1">
            {product.subtitle}
          </p>
        </div>

        <div className="mt-2 flex items-center justify-center gap-2.5 tabular-nums">
          <span
            className={`text-base font-bold ${
              discount > 0 ? "text-[#8A1F26]" : "text-[#1A1512]"
            }`}
          >
            {formatVnd(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-[13px] line-through text-[#62574E]">
              {formatVnd(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
