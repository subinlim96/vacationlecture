"use client";

import { Compass } from "lucide-react";

export function MapPlaceholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-slate-950 text-slate-500 rounded-3xl border border-slate-800 animate-pulse">
      <Compass className="h-10 w-10 text-cyan-500 animate-spin" style={{ animationDuration: '6s' }} />
      <span className="text-xs mt-3 font-semibold tracking-wide">부산 축제 지도 로딩 중...</span>
    </div>
  );
}
