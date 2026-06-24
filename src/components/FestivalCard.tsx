"use client";

import { Heart, MapPin, Calendar, ExternalLink } from "lucide-react";
import { FestivalItem } from "@/app/api/festivals/route";

interface FestivalCardProps {
  festival: FestivalItem;
  isBookmarked: boolean;
  onBookmarkToggle: (festival: FestivalItem) => void;
  onSelect: (festival: FestivalItem) => void;
}

export const getCategoryStyles = (category: string) => {
  switch (category) {
    case "문화/예술":
      return "bg-purple-500/10 text-purple-400 border-purple-500/20";
    case "해양/레저":
      return "bg-sky-500/10 text-sky-400 border-sky-500/20";
    case "역사/전통":
      return "bg-amber-500/10 text-amber-400 border-amber-500/20";
    case "푸드/웰빙":
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    default:
      return "bg-slate-500/10 text-slate-400 border-slate-500/20";
  }
};

export default function FestivalCard({
  festival,
  isBookmarked,
  onBookmarkToggle,
  onSelect,
}: FestivalCardProps) {
  // Safe Image fallback
  const imageSrc = festival.MAIN_IMG_THUMB || festival.MAIN_IMG_NORMAL;

  return (
    <div
      onClick={() => onSelect(festival)}
      className="glass-panel group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 transition-all duration-300 card-glow hover:translate-y-[-4px] cursor-pointer"
    >
      {/* Image section */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={festival.MAIN_TITLE}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-950 to-slate-900 text-slate-700">
            <MapPin className="h-8 w-8 stroke-[1.5]" />
            <span className="text-xs mt-2 font-medium">이미지 준비중</span>
          </div>
        )}

        {/* Badges Container (Gugun & Category) */}
        <div className="absolute left-3 top-3 z-10 flex gap-1.5">
          <div className="rounded-lg bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold text-cyan-400 backdrop-blur-md border border-white/5">
            {festival.GUGUN_NM}
          </div>
          <div className={`rounded-lg px-2.5 py-1 text-[10px] font-bold border backdrop-blur-md ${getCategoryStyles(festival.CATEGORY)}`}>
            {festival.CATEGORY}
          </div>
        </div>

        {/* Heart Bookmark Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBookmarkToggle(festival);
          }}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950/80 text-slate-300 backdrop-blur-md border border-white/5 transition-all hover:bg-slate-900 hover:text-white cursor-pointer"
          title={isBookmarked ? "즐겨찾기 해제" : "즐겨찾기 추가"}
        >
          <Heart
            className={`h-4.5 w-4.5 transition-all ${
              isBookmarked ? "fill-rose-500 text-rose-500 scale-110" : "text-slate-400 group-hover:text-slate-200"
            }`}
          />
        </button>
      </div>

      {/* Content section */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
          {festival.MAIN_TITLE}
        </h3>
        
        {festival.TITLE && (
          <p className="text-xs text-slate-400 line-clamp-1 mt-1 font-medium">
            {festival.TITLE}
          </p>
        )}

        <div className="mt-4 space-y-2 border-t border-slate-800/60 pt-3 text-[11px] sm:text-xs text-slate-400">
          {/* Date info */}
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-cyan-500 flex-shrink-0" />
            <span className="truncate">
              {festival.USAGE_DAY_WEEK_AND_TIME || festival.USAGE_DAY || "상세 일정 문의"}
            </span>
          </div>

          {/* Place info */}
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-indigo-500 flex-shrink-0" />
            <span className="truncate">
              {festival.MAIN_PLACE || festival.PLACE || "상세 장소 문의"}
            </span>
          </div>
        </div>

        {/* Action Link Footer */}
        <div className="mt-auto pt-4 flex items-center justify-between text-xs text-slate-400 font-medium">
          <span className="text-[10px] text-slate-500">
            {festival.USAGE_AMOUNT === "무료" ? "🎟️ 무료 입장" : "🎟️ 요금 정보 확인"}
          </span>
          <span className="flex items-center gap-1 text-cyan-400 group-hover:text-cyan-300 transition-colors">
            자세히 보기 <ExternalLink className="h-3 w-3" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function FestivalCardSkeleton() {
  return (
    <div className="glass-panel flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/20 animate-pulse">
      {/* Image Skeleton */}
      <div className="aspect-video w-full bg-slate-850" />

      {/* Content Skeleton */}
      <div className="flex flex-1 flex-col p-5 space-y-3">
        <div className="h-4 w-3/4 rounded bg-slate-800" />
        <div className="h-3 w-1/2 rounded bg-slate-800" />
        <div className="mt-4 space-y-2 border-t border-slate-800/60 pt-3">
          <div className="flex items-center gap-2">
            <div className="h-3.5 w-3.5 rounded-full bg-slate-800" />
            <div className="h-3 w-2/3 rounded bg-slate-800" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3.5 w-3.5 rounded-full bg-slate-800" />
            <div className="h-3 w-1/2 rounded bg-slate-800" />
          </div>
        </div>
      </div>
    </div>
  );
}
