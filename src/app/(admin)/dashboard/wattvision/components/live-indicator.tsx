"use client";

import { cn } from "@/lib/utils";

interface LiveIndicatorProps {
  status: "live" | "warning" | "danger";
}

export default function LiveIndicator({ status }: LiveIndicatorProps) {
  const color =
    status === "danger"
      ? "bg-[#FF453A]"
      : status === "warning"
        ? "bg-[#FFD60A]"
        : "bg-[#32D74B]";

  return (
    <div className="flex items-center gap-2">
      <span className="relative flex size-2.5">
        <span
          className={cn(
            "absolute inline-flex size-full animate-ping rounded-full opacity-75",
            color
          )}
        />
        <span
          className={cn("relative inline-flex size-2.5 rounded-full", color)}
        />
      </span>
      <span className="text-xs font-medium text-[#32D74B]">En vivo</span>
    </div>
  );
}
