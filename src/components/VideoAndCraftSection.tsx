"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { BRAND, NEW_IN_VIDEOS, USP_HIGHLIGHTS } from "@/data/catalog";
import { PauseIcon, PlayIcon } from "./Icons";

function VideoCard({
  src,
  poster,
  title,
  caption,
  tag,
}: (typeof NEW_IN_VIDEOS)[number]) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <article className="flex flex-col">
      <div className="gallery-frame p-2.5">
        <div
          role="button"
          tabIndex={0}
          onClick={togglePlay}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              togglePlay();
            }
          }}
          className="relative w-full aspect-[4/5] bg-[#1F1B18] overflow-hidden cursor-pointer group"
          aria-label={playing ? `Tạm dừng video ${title}` : `Phát video ${title}`}
        >
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            onEnded={() => setPlaying(false)}
            className="w-full h-full object-cover"
          />

          {/* Tag */}
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#FFFFFF]/90 text-[#1F1B18] text-[9px] uppercase tracking-[0.16em] font-medium">
            {tag}
          </span>

          {/* Play / Pause Button */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
              playing
                ? "opacity-0 group-hover:opacity-100 bg-black/15"
                : "opacity-100 bg-black/20"
            }`}
          >
            <span className="w-12 h-12 rounded-full bg-[#FFFFFF]/92 text-[#1F1B18] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
              {playing ? (
                <PauseIcon className="w-4 h-4" />
              ) : (
                <PlayIcon className="w-5 h-5 translate-x-0.5" />
              )}
            </span>
          </div>
        </div>
      </div>

      <h3 className="mt-4 text-xs uppercase tracking-[0.14em] text-[#1F1B18] font-medium">
        {title}
      </h3>
      <p className="mt-1.5 text-[11px] sm:text-xs text-[#6F665D] font-light leading-relaxed">
        {caption}
      </p>
    </article>
  );
}

export function VideoAndCraftSection() {
  return (
    <section
      id="lookbook"
      className="py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#FFFFFF] border-t border-[#EFEAE0]"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* 3-card row echoing LATEST INFORMATIONS */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#B5944E] mb-2">
            Lookbook · Reels Mới Nhất
          </p>
          <h2 className="font-serif text-[clamp(1.7rem,3.4vw,2.45rem)] font-normal uppercase tracking-[0.08em] text-[#1F1B18]">
            Cận cảnh hàng mới về
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {NEW_IN_VIDEOS.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>

        {/* Fabric detail & USP storytelling block */}
        <div className="mt-20 pt-16 border-t border-[#EFEAE0] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="gallery-frame p-3">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#F3EEE5]">
                <Image
                  src={BRAND.fabricDetail}
                  alt="Cận cảnh chất liệu vải kem mịn của ANNA clothing"
                  fill
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#B5944E] mb-2">
              Vì sao nàng yêu thích ANNA
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,3.4vw,2.5rem)] font-normal uppercase tracking-[0.06em] text-[#1F1B18] leading-[1.18]">
              Đồ xinh, vải đẹp &amp; trải nghiệm
              <br className="hidden sm:block" /> mua sắm thân thiện
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-[#6F665D] font-light leading-relaxed max-w-xl">
              Mỗi thiết kế được chọn lọc kỹ từ chất liệu mềm mát, lên phom gọn
              dáng đến từng đường kim mũi chỉ — giữ mức giá dễ chịu để bạn tự tin
              làm mới tủ đồ bất cứ lúc nào.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
              {USP_HIGHLIGHTS.map((usp, index) => (
                <div
                  key={usp.title}
                  className="pt-4 border-t border-[#E6DFD3] flex flex-col"
                >
                  <span className="font-serif text-sm text-[#B5944E] mb-1">
                    0{index + 1}
                  </span>
                  <h3 className="text-xs uppercase tracking-[0.12em] text-[#1F1B18] font-medium">
                    {usp.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] sm:text-xs text-[#6F665D] font-light leading-relaxed">
                    {usp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
