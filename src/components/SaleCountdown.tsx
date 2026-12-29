"use client";

import React, { useEffect, useState } from "react";

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  labelNote: string;
}

const INITIAL_TIME: TimeLeft = {
  days: "--",
  hours: "--",
  minutes: "--",
  seconds: "--",
  labelNote: "Hết 27/12",
};

function pad(value: number): string {
  return String(Math.max(0, value)).padStart(2, "0");
}

function getTargetTimestamp(nowMs: number): { target: number; labelNote: string } {
  const now = new Date(nowMs);
  const year = now.getFullYear();
  const dec27End = new Date(year, 11, 27, 23, 59, 59).getTime();

  // Official End of Season Sale ends 27/12.
  if (nowMs < dec27End) {
    return { target: dec27End, labelNote: "Kết thúc 27/12" };
  }

  // Right after 27/12 (e.g. year-end grace window), show live final-days countdown
  const yearEnd = new Date(year, 11, 31, 23, 59, 59).getTime();
  if (nowMs < yearEnd) {
    return { target: yearEnd, labelNote: "Gia hạn cuối năm · 27/12 → 31/12" };
  }

  const nextDec27 = new Date(year + 1, 11, 27, 23, 59, 59).getTime();
  return { target: nextDec27, labelNote: "Đợt ưu đãi tiếp theo · 27/12" };
}

interface SaleCountdownProps {
  variant?: "inline" | "card" | "banner";
}

export function SaleCountdown({ variant = "inline" }: SaleCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(INITIAL_TIME);

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const { target, labelNote } = getTargetTimestamp(now);
      const diff = Math.max(0, target - now);

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setTimeLeft({
        days: pad(days),
        hours: pad(hours),
        minutes: pad(minutes),
        seconds: pad(seconds),
        labelNote,
      });
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (variant === "banner") {
    const units = [
      { value: timeLeft.days, label: "Ngày" },
      { value: timeLeft.hours, label: "Giờ" },
      { value: timeLeft.minutes, label: "Phút" },
      { value: timeLeft.seconds, label: "Giây" },
    ];
    return (
      <div className="flex flex-col items-start gap-2">
        <div className="flex items-center gap-2 sm:gap-3">
          {units.map((unit, idx) => (
            <React.Fragment key={unit.label}>
              <div className="flex flex-col items-center min-w-[52px] sm:min-w-[60px] py-2.5 px-2 bg-white border border-[#E6DFD3]">
                <span className="font-serif text-2xl sm:text-3xl font-medium text-[#8E2A2F] leading-none tabular-nums">
                  {unit.value}
                </span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.14em] text-[#6F665D]">
                  {unit.label}
                </span>
              </div>
              {idx < units.length - 1 && (
                <span className="font-serif text-xl text-[#B5944E] select-none">
                  :
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
        <p className="text-[11px] tracking-[0.06em] text-[#6F665D]">
          {timeLeft.labelNote}
        </p>
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-5 px-5 py-3 bg-white border border-[#E6DFD3]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8E2A2F] animate-pulse" />
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-medium text-[#8E2A2F]">
            End of Season Sale · Giảm đến 20%
          </span>
        </div>
        <span className="hidden sm:inline-block w-px h-4 bg-[#E6DFD3]" />
        <div className="flex items-center gap-1.5 font-serif text-lg sm:text-xl text-[#1F1B18] tabular-nums leading-none">
          <span>{timeLeft.days}</span>
          <span className="text-[9px] font-sans uppercase tracking-[0.1em] text-[#6F665D] mr-1">
            n
          </span>
          <span className="text-[#B5944E]">:</span>
          <span>{timeLeft.hours}</span>
          <span className="text-[9px] font-sans uppercase tracking-[0.1em] text-[#6F665D] mr-1">
            g
          </span>
          <span className="text-[#B5944E]">:</span>
          <span>{timeLeft.minutes}</span>
          <span className="text-[9px] font-sans uppercase tracking-[0.1em] text-[#6F665D] mr-1">
            p
          </span>
          <span className="text-[#B5944E]">:</span>
          <span>{timeLeft.seconds}</span>
          <span className="text-[9px] font-sans uppercase tracking-[0.1em] text-[#6F665D]">
            s
          </span>
        </div>
      </div>
    );
  }

  return (
    <span className="tabular-nums font-medium tracking-[0.06em]">
      {timeLeft.days}n : {timeLeft.hours}g : {timeLeft.minutes}p : {timeLeft.seconds}s
    </span>
  );
}
