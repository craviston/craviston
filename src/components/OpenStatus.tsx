"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

function statusText(now: Date) {
  const parts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value || 0) % 24;
  const minute = Number(parts.find((p) => p.type === "minute")?.value || 0);
  const mins = hour * 60 + minute;
  const openAt = 10 * 60;
  const closeAt = 24 * 60;
  if (mins >= openAt && mins < closeAt) {
    const left = closeAt - mins;
    const h = Math.floor(left / 60);
    const m = left % 60;
    return {
      open: true,
      text:
        h > 0
          ? `Open now · closes in ${h}h ${m}m`
          : `Open now · closes in ${m}m`,
    };
  }
  const untilOpen = mins < openAt ? openAt - mins : openAt + 24 * 60 - mins;
  const h = Math.floor(untilOpen / 60);
  const m = untilOpen % 60;
  return {
    open: false,
    text:
      h > 0
        ? `Closed · opens at 10am in ${h}h ${m}m`
        : `Closed · opens at 10am in ${m}m`,
  };
}

export default function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState(() => statusText(new Date()));

  useEffect(() => {
    const tick = () => setStatus(statusText(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold text-[#f8e9d4] backdrop-blur ${className}`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${status.open ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" : "bg-red-400"}`}
      />
      <Clock className="h-4 w-4 text-[#f5a623]" />
      {status.text}
    </span>
  );
}
