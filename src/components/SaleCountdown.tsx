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
              <div className="flex flex-col items-center min-w-[58px] sm:min-w-[66px] py-3 px-2.5 bg-white border border-[#C9BBA4]">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#8A1F26] leading-none tabular-nums">
                  {unit.value}
                </span>
                <span className="mt-1.5 text-[11px] uppercase tracking-[0.1em] text-[#433A33] font-medium">
                  {unit.label}
                </span>
              </div>
              {idx < units.length - 1 && (
                <span className="font-serif text-2xl font-semibold text-[#7D5D1E] select-none">
                  :
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
        <p className="text-xs sm:text-[13px] font-medium tracking-[0.04em] text-[#433A33]">
          {timeLeft.labelNote}
        </p>
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-5 px-6 py-3.5 bg-white border border-[#C9BBA4] shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#8A1F26] animate-pulse" />
          <span className="text-xs sm:text-[13px] uppercase tracking-[0.1em] font-semibold text-[#8A1F26]">
            End of Season Sale · Giảm đến 20%
          </span>
        </div>
        <span className="hidden sm:inline-block w-px h-5 bg-[#C9BBA4]" />
        <div className="flex items-center gap-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#1A1512] tabular-nums leading-none">
          <span>{timeLeft.days}</span>
          <span className="text-xs font-sans uppercase text-[#433A33] mr-1">
            n
          </span>
          <span className="text-[#7D5D1E]">:</span>
          <span>{timeLeft.hours}</span>
          <span className="text-xs font-sans uppercase text-[#433A33] mr-1">
            g
          </span>
          <span className="text-[#7D5D1E]">:</span>
          <span>{timeLeft.minutes}</span>
          <span className="text-xs font-sans uppercase text-[#433A33] mr-1">
            p
          </span>
          <span className="text-[#7D5D1E]">:</span>
          <span>{timeLeft.seconds}</span>
          <span className="text-xs font-sans uppercase text-[#433A33]">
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
