"use client";

import React, { useMemo, useState } from "react";
import { PRODUCTS, type ProductCategory } from "@/data/catalog";
import { CATEGORY_LABELS } from "@/lib/format";
import { ProductCard } from "./ProductCard";
import { CloseIcon, SearchIcon } from "./Icons";

type FilterKey = ProductCategory | "all" | "new-in";
type SortKey = "featured" | "price-asc" | "price-desc" | "sale";

interface ProductCatalogProps {
  activeCategory: FilterKey;
  onChangeCategory: (category: FilterKey) => void;
  searchQuery: string;
  onChangeSearch: (q: string) => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

const FILTER_TABS: FilterKey[] = ["all", "new-in", "dam", "set", "ao-dai"];
const INITIAL_VISIBLE = 12;

export function ProductCatalog({
  activeCategory,
  onChangeCategory,
  searchQuery,
  onChangeSearch,
  searchInputRef,
}: ProductCatalogProps) {
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [showAll, setShowAll] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (activeCategory === "new-in" && !product.isNew) return false;
      if (
        activeCategory !== "all" &&
        activeCategory !== "new-in" &&
        product.category !== activeCategory
      ) {
        return false;
      }

      if (!query) return true;
      const haystack = [
        product.name,
        product.subtitle,
        product.collectionTag,
        product.color,
        product.occasion,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    switch (sortBy) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "sale":
        return [...list].sort((a, b) => {
          const discA = a.originalPrice ? a.originalPrice - a.price : 0;
          const discB = b.originalPrice ? b.originalPrice - b.price : 0;
          return discB - discA;
        });
      default:
        return list;
    }
  }, [activeCategory, searchQuery, sortBy]);

  const visibleProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, INITIAL_VISIBLE);
  const hasMore = filteredProducts.length > INITIAL_VISIBLE;

  const getCategoryCount = (key: FilterKey) => {
    if (key === "all") return PRODUCTS.length;
    if (key === "new-in") return PRODUCTS.filter((p) => p.isNew).length;
    return PRODUCTS.filter((p) => p.category === key).length;
  };

  return (
    <section
      id="catalog"
      className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#FFFFFF] border-y border-[#EFEAE0]"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Heading echoing RECENT DROPS */}
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-xs sm:text-[13px] uppercase tracking-[0.18em] font-semibold text-[#7D5D1E] mb-2">
            Catalogue · Freesize Dễ Chọn
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.8vw,2.95rem)] font-medium uppercase tracking-[0.06em] text-[#1A1512]">
            Sản phẩm &amp; Hàng mới
          </h2>
        </div>

        {/* Category Underline Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-9 gap-y-3 border-b border-[#DDD4C4] pb-3.5 mb-7">
          {FILTER_TABS.map((key) => {
            const isActive = activeCategory === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  onChangeCategory(key);
                  setShowAll(false);
                }}
                className={`relative pb-1 text-[13px] sm:text-sm uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#1A1512] font-semibold"
                    : "text-[#433A33] font-medium hover:text-[#8A1F26]"
                }`}
              >
                <span>{CATEGORY_LABELS[key]}</span>
                <span className="ml-1.5 text-xs font-semibold text-[#7D5D1E] tabular-nums">
                  ({getCategoryCount(key)})
                </span>
                {isActive && (
                  <span className="absolute -bottom-[15px] left-0 right-0 h-[2px] bg-[#8A1F26]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-8 sm:mb-10">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="w-4 h-4 text-[#433A33] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="Tìm Remi, Joey, Set Dency, áo dài..."
              className="w-full h-11 pl-10 pr-9 bg-[#FAF8F4] border border-[#C9BBA4] text-sm text-[#1A1512] placeholder:text-[#6E6258] focus:outline-none focus:border-[#1A1512] transition-colors"
              aria-label="Tìm kiếm sản phẩm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onChangeSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#433A33] hover:text-[#1A1512] cursor-pointer"
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-[13px] font-medium text-[#433A33] tabular-nums">
              Hiển thị {visibleProducts.length}/{filteredProducts.length} mẫu
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sắp xếp sản phẩm"
              className="h-11 px-3.5 bg-[#FAF8F4] border border-[#C9BBA4] text-[13px] font-medium text-[#1A1512] focus:outline-none focus:border-[#1A1512] cursor-pointer"
            >
              <option value="featured">Nổi bật nhất</option>
              <option value="sale">Ưu đãi nhiều nhất</option>
              <option value="price-asc">Giá thấp đến cao</option>
              <option value="price-desc">Giá cao đến thấp</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {visibleProducts.length === 0 ? (
          <div className="py-16 text-center border border-dashed border-[#E6DFD3] bg-[#FAF8F4]">
            <p className="font-serif text-xl text-[#1F1B18]">
              Không tìm thấy mẫu phù hợp
            </p>
            <p className="mt-1.5 text-xs text-[#6F665D]">
              Thử từ khóa khác hoặc chuyển về danh mục Tất cả nhé.
            </p>
            <button
              type="button"
              onClick={() => {
                onChangeCategory("all");
                onChangeSearch("");
              }}
              className="mt-5 px-6 py-2.5 bg-[#1F1B18] text-white text-[11px] uppercase tracking-[0.14em] hover:bg-[#8E2A2F] transition-colors cursor-pointer"
            >
              Xem tất cả sản phẩm
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-7 gap-y-9 sm:gap-y-11">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Load more toggle */}
        {hasMore && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-10 py-3.5 border border-[#1A1512] text-[#1A1512] text-[13px] uppercase tracking-[0.12em] font-semibold hover:bg-[#1A1512] hover:text-white transition-colors cursor-pointer"
            >
              {showAll
                ? "Thu gọn bớt"
                : `Xem thêm ${filteredProducts.length - INITIAL_VISIBLE} sản phẩm`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
