"use client";

import React, { useCallback, useRef, useState } from "react";
import type { ProductCategory } from "@/data/catalog";
import { CartProvider } from "./CartContext";
import { Header } from "./Header";
import { HeroGallery } from "./HeroGallery";
import { BrandStatement } from "./BrandStatement";
import { CollectionsGrid } from "./CollectionsGrid";
import { ProductCatalog } from "./ProductCatalog";
import { AnniversaryBanner } from "./AnniversaryBanner";
import { NewsletterSection } from "./NewsletterSection";
import { VideoAndCraftSection } from "./VideoAndCraftSection";
import { TrustStrip } from "./TrustStrip";
import { StoresSection } from "./StoresSection";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { ProductModal } from "./ProductModal";
import { FloatingChat } from "./FloatingChat";

export function StorefrontApp() {
  const [activeCategory, setActiveCategory] = useState<
    ProductCategory | "all" | "new-in"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleSelectCategory = useCallback(
    (category: ProductCategory | "all" | "new-in") => {
      setActiveCategory(category);
      const el = document.getElementById("catalog");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    []
  );

  const handleOpenSearch = useCallback(() => {
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 350);
  }, []);

  return (
    <CartProvider>
      <Header
        onSelectCategory={handleSelectCategory}
        onOpenSearch={handleOpenSearch}
      />

      <main className="flex-1">
        <HeroGallery />
        <BrandStatement />
        <CollectionsGrid onSelectCategory={handleSelectCategory} />
        <ProductCatalog
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          searchInputRef={searchInputRef}
        />
        <AnniversaryBanner onSelectCategory={handleSelectCategory} />
        <NewsletterSection />
        <VideoAndCraftSection />
        <TrustStrip />
        <StoresSection />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />

      <CartDrawer />
      <ProductModal />
      <FloatingChat />
    </CartProvider>
  );
}
