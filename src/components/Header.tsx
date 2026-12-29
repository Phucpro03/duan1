"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BRAND, type ProductCategory } from "@/data/catalog";
import { useCart } from "./CartContext";
import { SaleCountdown } from "./SaleCountdown";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "./Icons";

interface HeaderProps {
  onSelectCategory: (category: ProductCategory | "all" | "new-in") => void;
  onOpenSearch: () => void;
}

export function Header({ onSelectCategory, onOpenSearch }: HeaderProps) {
  const { itemCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    category?: ProductCategory | "all" | "new-in"
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (category) {
      onSelectCategory(category);
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E6DFD3]">
      {/* Announcement strip for End of Season Sale */}
      <div className="bg-[#1A1512] text-[#FAF8F4] text-xs sm:text-[13px] tracking-[0.08em] uppercase">
        <div className="max-w-[1440px] mx-auto px-4 h-9 flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#EBC67A] shrink-0" />
          <span className="truncate">
            <strong className="font-semibold text-[#F4D594]">
              {BRAND.saleName}
            </strong>{" "}
            — {BRAND.saleDiscount} ({BRAND.saleEndLabel})
          </span>
          <span className="hidden md:inline-block text-[#FAF8F4]/40">|</span>
          <span className="hidden md:inline-flex items-center gap-1.5 text-[#F4D594] font-medium">
            <span>Còn lại</span>
            <SaleCountdown variant="inline" />
          </span>
        </div>
      </div>

      {/* Main 3-column symmetric editorial header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] grid grid-cols-3 items-center">
        {/* Left Navigation */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[#1F1B18] hover:text-[#8E2A2F] transition-colors cursor-pointer"
            aria-label="Mở menu điều hướng"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-7 text-[13px] uppercase tracking-[0.1em] font-medium text-[#2F2822]"
          >
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, "top")}
              className="hover:text-[#8A1F26] transition-colors"
            >
              Trang chủ
            </a>
            <a
              href="#collections"
              onClick={(e) => handleNavClick(e, "collections")}
              className="hover:text-[#8A1F26] transition-colors"
            >
              Bộ sưu tập
            </a>
            <a
              href="#catalog"
              onClick={(e) => handleNavClick(e, "catalog", "new-in")}
              className="hover:text-[#8A1F26] transition-colors"
            >
              Hàng mới
            </a>
            <a
              href="#stores"
              onClick={(e) => handleNavClick(e, "stores")}
              className="hover:text-[#8A1F26] transition-colors"
            >
              Cửa hàng
            </a>
          </nav>
        </div>

        {/* Center Logo & Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "top")}
          className="justify-self-center flex items-center gap-2.5 group"
          aria-label="ANNA clothing — về đầu trang"
        >
          <span className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-[#E6DFD3] bg-white shrink-0">
            <Image
              src={BRAND.logo}
              alt="Logo ANNA clothing"
              fill
              sizes="36px"
              className="object-cover scale-105 group-hover:scale-110 transition-transform duration-300"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl sm:text-[24px] tracking-[0.18em] uppercase font-semibold text-[#1A1512]">
              {BRAND.shortName}
            </span>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#433A33] font-medium mt-0.5 text-center">
              clothing
            </span>
          </span>
        </a>

        {/* Right Actions */}
        <div className="justify-self-end flex items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden sm:inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.1em] font-medium text-[#2F2822] hover:text-[#8A1F26] transition-colors cursor-pointer"
            aria-label="Tìm kiếm sản phẩm"
          >
            <SearchIcon className="w-4 h-4" />
            <span className="hidden xl:inline">Tìm kiếm</span>
          </button>

          <a
            href={BRAND.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block text-[13px] uppercase tracking-[0.1em] font-medium text-[#2F2822] hover:text-[#8A1F26] transition-colors"
          >
            Tư vấn
          </a>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.1em] font-medium text-[#1A1512] hover:text-[#8A1F26] transition-colors cursor-pointer"
            aria-label={`Mở giỏ hàng (${itemCount} sản phẩm)`}
          >
            <BagIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Giỏ hàng</span>
            <span
              className={`inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 rounded-full text-[11px] font-semibold tabular-nums transition-colors ${
                itemCount > 0
                  ? "bg-[#8A1F26] text-white"
                  : "bg-[#EAE2D4] text-[#2F2822]"
              }`}
            >
              {itemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden animate-fade-in">
          <div
            className="absolute inset-0 bg-[#1F1B18]/45 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-[82vw] max-w-xs h-full bg-[#FAF8F4] border-r border-[#E6DFD3] flex flex-col p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-5 border-b border-[#E6DFD3]">
              <span className="font-serif text-xl tracking-[0.18em] uppercase">
                ANNA <span className="text-xs font-sans tracking-[0.2em] text-[#6F665D]">clothing</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-[#1F1B18] cursor-pointer"
                aria-label="Đóng menu"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col py-6 gap-1 text-xs uppercase tracking-[0.16em]">
              {[
                { label: "Trang chủ", id: "top" },
                { label: "Bộ sưu tập nổi bật", id: "collections" },
                { label: "Hàng mới (New In)", id: "catalog", cat: "new-in" as const },
                { label: "Đầm & Váy freesize", id: "catalog", cat: "dam" as const },
                { label: "Set bộ & Áo kiểu", id: "catalog", cat: "set" as const },
                { label: "Áo dài cách tân", id: "catalog", cat: "ao-dai" as const },
                { label: "Video Lookbook", id: "lookbook" },
                { label: "3 Cửa hàng TP. HCM", id: "stores" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id, item.cat)}
                  className="py-3 border-b border-[#E6DFD3]/60 text-[#3B342E] hover:text-[#8E2A2F] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-4 flex flex-col gap-2.5 text-xs">
              <a
                href={`tel:${BRAND.hotlineRaw}`}
                className="w-full py-3 text-center border border-[#1F1B18] text-[#1F1B18] uppercase tracking-[0.14em]"
              >
                Hotline: {BRAND.hotlineDisplay}
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={BRAND.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 text-center bg-[#1F1B18] text-white uppercase tracking-[0.12em]"
                >
                  Messenger
                </a>
                <a
                  href={BRAND.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 text-center bg-[#8E2A2F] text-white uppercase tracking-[0.12em]"
                >
                  Zalo
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
