"use client";

import { Search, MapPin, Calendar, Sparkles } from "lucide-react";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
  filteredCount: number;
}

export default function Hero({
  searchQuery,
  onSearchChange,
  totalCount,
  filteredCount,
}: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-[#0b0f19] py-16 sm:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        {/* Glow gradients */}
        <div className="absolute -left-1/4 -top-1/4 h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -right-1/4 -bottom-1/4 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[120px]" />
        
        {/* Dot pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Badge */}
        <div className="mx-auto mb-4 inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-400 border border-cyan-500/20">
          <Sparkles className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '3s' }} />
          <span>2026 Busan Festival Map</span>
        </div>

        {/* Title */}
        <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          부산의 모든 축제를 <br />
          <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
            한눈에 탐색해보세요
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed">
          부산광역시 전역에서 개최되는 문화예술, 역사, 바다 축제 정보를 실시간 지도로 탐색하고, 관심 목록을 모아 투어를 계획하세요.
        </p>

        {/* Search Bar */}
        <div className="mx-auto mt-10 max-w-xl">
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="축제 이름, 개최 장소 또는 키워드를 검색해보세요..."
              className="w-full rounded-2xl bg-slate-900/80 pl-12 pr-4 py-4 text-sm text-white placeholder-slate-500 border border-slate-800 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all shadow-xl"
            />
          </div>
        </div>

        {/* Quick statistics */}
        <div className="mx-auto mt-8 flex max-w-md justify-center gap-8 text-slate-400 text-xs sm:text-sm">
          <div className="flex items-center gap-1.5 bg-slate-900/40 px-3.5 py-1.5 rounded-xl border border-slate-800/40">
            <Calendar className="h-4 w-4 text-cyan-400" />
            <span>
              총 <strong className="text-white font-semibold">{totalCount}개</strong>의 등록 축제
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-900/40 px-3.5 py-1.5 rounded-xl border border-slate-800/40">
            <MapPin className="h-4 w-4 text-indigo-400" />
            <span>
              검색 결과 <strong className="text-cyan-400 font-semibold">{filteredCount}개</strong> 매칭
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
