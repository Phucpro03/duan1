"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { BRAND, type Product } from "@/data/catalog";
import { formatVnd, getDiscountPercent } from "@/lib/format";
import { useCart } from "./CartContext";
import { BagIcon, CloseIcon, MessengerIcon, MinusIcon, PlusIcon } from "./Icons";

function ProductModalContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addToCart, openCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FAF8F4] border border-[#E6DFD3] shadow-2xl grid grid-cols-1 md:grid-cols-12 animate-scale-in">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3.5 right-3.5 z-10 w-9 h-9 bg-white/90 border border-[#E6DFD3] flex items-center justify-center text-[#1F1B18] hover:text-[#8E2A2F] transition-colors cursor-pointer"
        aria-label="Đóng xem nhanh"
      >
        <CloseIcon className="w-4 h-4" />
      </button>

      {/* Left: Gallery */}
      <div className="md:col-span-6 p-4 sm:p-6 bg-white border-b md:border-b-0 md:border-r border-[#E6DFD3] flex flex-col gap-3">
        <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F3EEE5]">
          <Image
            src={product.images[selectedImage] ?? product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 92vw, 420px"
            className="object-cover object-top"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#8E2A2F] text-white text-[10px] uppercase tracking-[0.14em] font-medium">
              -{discount}% Sale
            </span>
          )}
        </div>

        {product.images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {product.images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setSelectedImage(idx)}
                className={`relative w-16 aspect-[3/4] shrink-0 overflow-hidden border transition-all cursor-pointer ${
                  idx === selectedImage
                    ? "border-[#1F1B18]"
                    : "border-[#E6DFD3] opacity-70 hover:opacity-100"
                }`}
                aria-label={`Xem góc ảnh ${idx + 1}`}
              >
                <Image
                  src={img}
                  alt={`${product.name} góc ${idx + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Product Info */}
      <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#B5944E]">
            {product.collectionTag} · {product.occasion}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal uppercase tracking-[0.04em] text-[#1F1B18]">
            {product.name}
          </h2>
          <p className="mt-1 text-xs sm:text-[13px] text-[#6F665D] font-light">
            {product.subtitle}
          </p>

          <div className="mt-5 flex items-baseline gap-3 tabular-nums">
            <span className="font-serif text-3xl text-[#8E2A2F] leading-none">
              {formatVnd(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm line-through text-[#9A9188]">
                {formatVnd(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="mt-5 text-xs sm:text-[13px] text-[#4C453E] leading-relaxed font-light">
            {product.description}
          </p>

          <div className="mt-6 py-4 border-y border-[#E6DFD3] space-y-2 text-xs">
            <div className="flex justify-between gap-4">
              <span className="text-[#6F665D]">Kích cỡ</span>
              <span className="font-medium text-[#1F1B18]">
                {product.sizeNote}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6F665D]">Màu sắc</span>
              <span className="font-medium text-[#1F1B18]">
                {product.color}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6F665D]">Chất liệu</span>
              <span className="font-medium text-[#1F1B18] text-right">
                {product.fabricNote}
              </span>
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-5 flex items-center gap-4">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#6F665D]">
              Số lượng
            </span>
            <div className="inline-flex items-center bg-white border border-[#D8CFC0]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 flex items-center justify-center text-[#1F1B18] hover:bg-[#F3EEE5] cursor-pointer"
                aria-label="Giảm số lượng"
              >
                <MinusIcon className="w-3.5 h-3.5" />
              </button>
              <span className="w-10 text-center text-xs tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="w-9 h-9 flex items-center justify-center text-[#1F1B18] hover:bg-[#F3EEE5] cursor-pointer"
                aria-label="Tăng số lượng"
              >
                <PlusIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-7 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              addToCart(product, quantity);
              onClose();
              openCart();
            }}
            className="w-full py-3.5 bg-[#1F1B18] text-[#FAF8F4] text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-[#8E2A2F] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <BagIcon className="w-4 h-4" />
            <span>
              Thêm vào giỏ · {formatVnd(product.price * quantity)}
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2.5 text-[10px] uppercase tracking-[0.13em]">
            <a
              href={BRAND.messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 bg-white border border-[#D8CFC0] text-[#1F1B18] hover:border-[#1F1B18] transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <MessengerIcon className="w-3.5 h-3.5" />
              <span>Tư vấn Messenger</span>
            </a>
            <a
              href={BRAND.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 bg-white border border-[#D8CFC0] text-[#8E2A2F] hover:border-[#8E2A2F] transition-colors inline-flex items-center justify-center font-medium"
            >
              Nhắn Zalo giữ mẫu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductModal() {
  const { activeProduct, closeProduct } = useCart();

  useEffect(() => {
    if (!activeProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProduct();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProduct, closeProduct]);

  if (!activeProduct) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết ${activeProduct.name}`}
    >
      <div
        className="absolute inset-0 bg-[#1F1B18]/55 backdrop-blur-[2px]"
        onClick={closeProduct}
      />
      <ProductModalContent
        key={activeProduct.id}
        product={activeProduct}
        onClose={closeProduct}
      />
    </div>
  );
}
