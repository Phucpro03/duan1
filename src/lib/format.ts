import type { ProductCategory } from "@/data/catalog";

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")}₫`;
}

export function getDiscountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export const CATEGORY_LABELS: Record<ProductCategory | "all" | "new-in", string> = {
  all: "Tất cả",
  "new-in": "Hàng mới",
  dam: "Đầm & Váy",
  set: "Set bộ",
  "ao-dai": "Áo dài",
};
