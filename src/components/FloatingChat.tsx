"use client";

import React from "react";
import { BRAND } from "@/data/catalog";
import { MessengerIcon } from "./Icons";

export function FloatingChat() {
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-2 items-end">
      <a
        href={BRAND.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat với ANNA clothing qua Zalo"
        title="Chat Zalo giữ mẫu nhanh"
        className="group flex items-center justify-center gap-0 hover:gap-2 h-10 min-w-10 px-3 rounded-full bg-[#8E2A2F]/95 text-white shadow-md hover:bg-[#742024] transition-all duration-300 border border-white/25"
      >
        <span className="text-[11px] font-semibold tracking-wide">Zalo</span>
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[120px] transition-all duration-300 text-[10px] uppercase tracking-[0.1em] font-light opacity-0 group-hover:opacity-100">
          Giữ mẫu
        </span>
      </a>

      <a
        href={BRAND.messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat với ANNA clothing qua Messenger"
        title="Nhắn tin qua Messenger"
        className="group flex items-center justify-center gap-0 hover:gap-2 h-10 min-w-10 px-3 rounded-full bg-[#1F1B18]/92 text-[#FAF8F4] shadow-md hover:bg-[#3A322C] transition-all duration-300 border border-[#B5944E]/45"
      >
        <MessengerIcon className="w-4 h-4 text-[#E6C98B] shrink-0" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[120px] transition-all duration-300 text-[10px] uppercase tracking-[0.1em] font-light opacity-0 group-hover:opacity-100">
          Messenger
        </span>
      </a>
    </div>
  );
}
