import React from "react";
import { BRAND } from "@/data/catalog";
import { SaleCountdown } from "./SaleCountdown";

export function BrandStatement() {
  const stats = [
    {
      value: BRAND.followersLabel,
      label: "Người theo dõi Facebook",
    },
    {
      value: `${BRAND.googleRating}★`,
      label: `${BRAND.googleReviewsCount} Đánh giá Google`,
    },
    {
      value: String(BRAND.storesCount),
      label: "Cửa hàng TP. HCM",
    },
  ];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#FAF8F4]">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-serif text-[clamp(1.7rem,3.6vw,2.65rem)] font-normal uppercase tracking-[0.06em] text-[#1F1B18] leading-[1.2]">
          Thiết kế nữ tính, dễ mặc
          <br />
          dành riêng cho nàng mỗi ngày
        </h2>
        <p className="mt-5 text-xs sm:text-sm text-[#6F665D] leading-relaxed max-w-xl mx-auto font-light">
          Hơn 10 năm đồng hành cùng nữ sinh, sinh viên và nhân viên văn phòng trẻ
          tại TP. HCM. Đa số mẫu là{" "}
          <span className="text-[#1F1B18] font-medium">freesize giá mềm</span>,
          chất vải đẹp và được thử đồ mẫu thoải mái trước khi lấy đồ mới khi
          thanh toán.
        </p>

        {/* 3 large serif KPI numbers matching reference 5K+ | 9K+ | 1K+ */}
        <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-10 max-w-xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-serif text-[clamp(2rem,4.5vw,3.1rem)] font-normal text-[#1F1B18] leading-none tabular-nums">
                {stat.value}
              </span>
              <span className="mt-2 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#6F665D] leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Integrated live End of Season Sale countdown */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <SaleCountdown variant="card" />
        </div>
      </div>
    </section>
  );
}
