"use client";

import React from "react";
import { BRAND } from "@/data/catalog";
import { MessengerIcon } from "./Icons";

export function FloatingChat() {
  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-2.5 items-end">
      <a
        href={BRAND.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat với ANNA clothing qua Zalo"
        className="group flex items-center gap-2 h-11 px-4 rounded-full bg-[#8E2A2F] text-white shadow-lg hover:bg-[#742024] transition-all hover:scale-[1.03] border border-white/20"
      >
        <span className="text-[11px] font-semibold tracking-wider">Zalo</span>
        <span className="hidden sm:inline text-[10px] uppercase tracking-[0.12em] font-light opacity-90">
          Giữ mẫu nhanh
        </span>
      </a>

      <a
        href={BRAND.messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat với ANNA clothing qua Messenger"
        className="group flex items-center gap-2 h-11 px-4 rounded-full bg-[#1F1B18] text-[#FAF8F4] shadow-lg hover:bg-[#3A322C] transition-all hover:scale-[1.03] border border-[#B5944E]/40"
      >
        <MessengerIcon className="w-4 h-4 text-[#E6C98B]" />
        <span className="hidden sm:inline text-[10px] uppercase tracking-[0.12em] font-light">
          Messenger
        </span>
      </a>
    </div>
  );
}
