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
    <section className="py-16 sm:py-22 px-4 sm:px-8 bg-[#FAF8F4]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-medium uppercase tracking-[0.05em] text-[#1A1512] leading-[1.18]">
          Thiết kế nữ tính, dễ mặc
          <br />
          dành riêng cho nàng mỗi ngày
        </h2>
        <p className="mt-5 text-[15px] sm:text-base text-[#3C332C] leading-relaxed max-w-2xl mx-auto">
          Hơn 10 năm đồng hành cùng nữ sinh, sinh viên và nhân viên văn phòng trẻ
          tại TP. HCM. Đa số mẫu là{" "}
          <span className="text-[#1A1512] font-semibold">freesize giá mềm</span>,
          chất vải đẹp và được thử đồ mẫu thoải mái trước khi lấy đồ mới khi
          thanh toán.
        </p>

        {/* 3 large serif KPI numbers */}
        <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-10 max-w-2xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-serif text-[clamp(2.35rem,5vw,3.5rem)] font-semibold text-[#1A1512] leading-none tabular-nums">
                {stat.value}
              </span>
              <span className="mt-2.5 text-xs sm:text-[13px] uppercase tracking-[0.08em] text-[#433A33] font-medium leading-snug">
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
