"use client";

import React, { useState } from "react";
import { CheckIcon } from "./Icons";

const SUB_KEY = "anna-clothing-newsletter-email";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Vui lòng nhập địa chỉ email hợp lệ nhé.");
      return;
    }
    setError("");
    setSubmitted(true);
    try {
      window.localStorage.setItem(SUB_KEY, trimmed);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <section
      id="newsletter"
      className="py-16 sm:py-22 px-4 sm:px-8 bg-[#FAF8F4]"
    >
      <div className="max-w-lg mx-auto text-center">
        <h2 className="font-serif text-[clamp(1.6rem,3.2vw,2.25rem)] font-normal uppercase tracking-[0.06em] text-[#1F1B18] leading-[1.2]">
          Đăng ký để không bỏ lỡ
          <br />
          mẫu mới &amp; đợt sale từ ANNA
        </h2>
        <p className="mt-3 text-xs sm:text-[13px] text-[#6F665D] font-light leading-relaxed">
          Nhận thông báo sớm nhất về các thiết kế <span className="italic">new in</span>{" "}
          mỗi tuần, lookbook áo dài theo mùa và ưu đãi riêng cho thành viên.
        </p>

        {submitted ? (
          <div className="mt-7 px-5 py-4 bg-white border border-[#B5944E]/50 inline-flex items-center gap-2.5 text-xs text-[#1F1B18]">
            <span className="w-5 h-5 rounded-full bg-[#8E2A2F] text-white flex items-center justify-center shrink-0">
              <CheckIcon className="w-3 h-3" />
            </span>
            <span>
              Cảm ơn bạn đã đăng ký! ANNA sẽ gửi tin mẫu mới tới{" "}
              <strong className="font-medium">{email}</strong>.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col sm:flex-row items-stretch justify-center gap-2.5"
            noValidate
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="Nhập địa chỉ email của bạn"
              aria-label="Địa chỉ email nhận tin"
              className="flex-1 h-11 px-4 bg-[#FFFFFF] border border-[#D8CFC0] text-xs text-[#1F1B18] placeholder:text-[#9A9188] focus:outline-none focus:border-[#1F1B18] transition-colors"
            />
            <button
              type="submit"
              className="h-11 px-7 bg-[#1F1B18] text-[#FAF8F4] text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-[#8E2A2F] transition-colors cursor-pointer shrink-0"
            >
              Đăng ký
            </button>
          </form>
        )}

        {error && (
          <p className="mt-2.5 text-[11px] text-[#8E2A2F]" role="alert">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
