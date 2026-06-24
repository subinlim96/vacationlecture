"use client";

import { X, Heart, MapPin, Calendar, Phone, Info, Globe, Compass, ArrowRight } from "lucide-react";
import { FestivalItem } from "@/app/api/festivals/route";
import { getCategoryStyles } from "./FestivalCard";

interface FestivalDetailModalProps {
  festival: FestivalItem | null;
  isOpen: boolean;
  onClose: () => void;
  isBookmarked: boolean;
  onBookmarkToggle: (festival: FestivalItem) => void;
}

export default function FestivalDetailModal({
  festival,
  isOpen,
  onClose,
  isBookmarked,
  onBookmarkToggle,
}: FestivalDetailModalProps) {
  if (!isOpen || !festival) return null;

  // Safe Image fallback
  const imageSrc = festival.MAIN_IMG_NORMAL || festival.MAIN_IMG_THUMB;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md transition-opacity">
      {/* Modal Dialog */}
      <div
        className="glass-panel relative flex h-full max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl shadow-2xl text-slate-200 border border-slate-800 bg-[#0f172a]"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header Actions */}
        <div className="absolute right-4 top-4 z-20 flex gap-2">
          {/* Bookmark Button */}
          <button
            onClick={() => onBookmarkToggle(festival)}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/80 text-slate-300 backdrop-blur-md border border-slate-800/80 transition-all hover:bg-slate-800 hover:text-white cursor-pointer"
            title={isBookmarked ? "즐겨찾기 해제" : "즐겨찾기 추가"}
          >
            <Heart
              className={`h-5 w-5 transition-transform ${
                isBookmarked ? "fill-rose-500 text-rose-500 scale-110" : "text-slate-400"
              }`}
            />
          </button>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/80 text-slate-300 backdrop-blur-md border border-slate-800/80 transition-all hover:bg-slate-800 hover:text-white cursor-pointer"
            title="닫기"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable container */}
        <div className="flex-1 overflow-y-auto">
          {/* Banner Image */}
          <div className="relative aspect-video w-full bg-slate-950 sm:aspect-[21/9]">
            {imageSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageSrc}
                alt={festival.MAIN_TITLE}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-950 to-slate-900 text-slate-700">
                <Compass className="h-12 w-12 stroke-[1.2]" />
                <span className="text-sm mt-2 font-medium">이미지 준비중</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/20 to-transparent" />
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Title Block */}
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-cyan-500/10 px-2.5 py-1 text-xs font-bold text-cyan-400 border border-cyan-500/20">
                  {festival.GUGUN_NM}
                </span>
                <span className={`rounded-lg px-2.5 py-1 text-xs font-bold border ${getCategoryStyles(festival.CATEGORY)}`}>
                  {festival.CATEGORY}
                </span>
                {festival.USAGE_AMOUNT === "무료" && (
                  <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/20">
                    🎟️ 무료 입장
                  </span>
                )}
              </div>
              <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl leading-snug">
                {festival.MAIN_TITLE}
              </h2>
              {festival.TITLE && (
                <p className="mt-2 text-sm text-cyan-400 font-medium tracking-tight">
                  {festival.TITLE}
                </p>
              )}
              {festival.SUBTITLE && (
                <p className="mt-1 text-xs text-slate-400 font-medium">
                  {festival.SUBTITLE}
                </p>
              )}
            </div>

            {/* Description */}
            {festival.ITEMCNTNTS && (
              <div className="rounded-2xl bg-slate-900/40 p-5 border border-slate-800/60">
                <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-1.5">
                  <Info className="h-4 w-4 text-cyan-400" />
                  축제 소개
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                  {festival.ITEMCNTNTS.trim()}
                </p>
              </div>
            )}

            {/* Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Column: Date & Place */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex-shrink-0">
                    <Calendar className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400">축제 일정</h4>
                    <p className="text-sm text-slate-200 mt-0.5">
                      {festival.USAGE_DAY_WEEK_AND_TIME || festival.USAGE_DAY || "일정 정보 미정"}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex-shrink-0">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400">개최 장소</h4>
                    <p className="text-sm text-slate-200 mt-0.5 font-medium">
                      {festival.MAIN_PLACE || festival.PLACE || "장소 정보 없음"}
                    </p>
                    {festival.ADDR1 && (
                      <p className="text-xs text-slate-400 mt-1">
                        {festival.ADDR1} {festival.ADDR2}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Cost & Contact */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 flex-shrink-0">
                    <Info className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400">이용 요금</h4>
                    <p className="text-sm text-slate-200 mt-0.5 whitespace-pre-line">
                      {festival.USAGE_AMOUNT || "요금 정보 확인 필요 (현장 문의)"}
                    </p>
                  </div>
                </div>

                {festival.CNTCT_TEL && (
                  <div className="flex gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 flex-shrink-0">
                      <Phone className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-400">문의처</h4>
                      <p className="text-sm text-slate-200 mt-0.5 font-semibold">
                        <a href={`tel:${festival.CNTCT_TEL}`} className="hover:text-cyan-400 transition-colors">
                          {festival.CNTCT_TEL}
                        </a>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Transport info */}
            {festival.TRFC_INFO && (
              <div className="space-y-2 border-t border-slate-800/80 pt-4">
                <h4 className="text-xs font-bold text-slate-400">찾아오시는 길</h4>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {festival.TRFC_INFO.trim()}
                </p>
              </div>
            )}

            {/* Accessibility info */}
            {festival.MIDDLE_SIZE_RM1 && (
              <div className="rounded-xl bg-slate-900/20 p-4 border border-slate-800/40 text-xs text-slate-400 space-y-1">
                <strong className="text-slate-200 font-semibold flex items-center gap-1">
                  ♿ 편의 정보 / 교통 약자 안내
                </strong>
                <p className="leading-relaxed">
                  {festival.MIDDLE_SIZE_RM1}
                </p>
              </div>
            )}

            {/* Actions Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6">
              {/* Coordinates details */}
              <div className="text-[10px] text-slate-500">
                위치 정보: {festival.LAT.toFixed(6)}, {festival.LNG.toFixed(6)}
              </div>

              {/* Homepage Link Button */}
              {festival.HOMEPAGE_URL && (
                <a
                  href={festival.HOMEPAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-cyan-500/10 transition-all hover:brightness-110 cursor-pointer"
                >
                  <Globe className="h-4 w-4" />
                  <span>공식 홈페이지 방문</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
