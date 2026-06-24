"use client";

import { useState } from "react";
import { Compass, Heart, X, Trash2, MapPin } from "lucide-react";
import { FestivalItem } from "@/app/api/festivals/route";

interface HeaderProps {
  bookmarks: FestivalItem[];
  onRemoveBookmark: (item: FestivalItem) => void;
  onSelectFestival: (item: FestivalItem) => void;
}

export default function Header({
  bookmarks,
  onRemoveBookmark,
  onSelectFestival,
}: HeaderProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      <header className="glass-nav sticky top-0 z-40 w-full px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-lg">
              <Compass className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-white via-slate-200 to-primary bg-clip-text text-xl font-bold tracking-tight text-transparent">
                Busan Festival Finder
              </h1>
              <p className="hidden text-[10px] font-medium text-slate-400 sm:block">
                부산 축제 지도 & 정보 서비스
              </p>
            </div>
          </div>

          {/* Navigation & Bookmarks */}
          <nav className="flex items-center gap-4">
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="group relative flex items-center gap-2 rounded-xl bg-slate-800/60 px-4 py-2 text-sm font-medium border border-slate-700/50 text-slate-200 transition-all hover:bg-slate-800 hover:text-white"
            >
              <Heart className="h-4 w-4 text-rose-500 fill-rose-500 transition-transform group-hover:scale-110" />
              <span>즐겨찾기</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {bookmarks.length}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Bookmarks Drawer Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-opacity">
          <div
            className="flex h-full w-full max-w-md flex-col bg-[#0f172a] text-slate-200 border-l border-slate-800/80 shadow-2xl transition-transform"
            role="dialog"
            aria-modal="true"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-800 p-6">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-500 fill-rose-500" />
                <h2 className="text-lg font-bold text-white">즐겨찾기 목록 ({bookmarks.length})</h2>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {bookmarks.length === 0 ? (
                <div className="flex h-64 flex-col items-center justify-center text-center">
                  <Heart className="h-12 w-12 text-slate-700 mb-3" />
                  <p className="text-slate-400 font-medium">저장된 축제가 없습니다.</p>
                  <p className="text-xs text-slate-500 mt-1">축제 카드의 하트 버튼을 눌러 추가해보세요!</p>
                </div>
              ) : (
                bookmarks.map((festival) => (
                  <div
                    key={festival.UC_SEQ}
                    className="group relative flex gap-4 rounded-xl bg-slate-900/60 p-3 border border-slate-800/60 hover:border-slate-700/80 hover:bg-slate-900 transition-all cursor-pointer"
                    onClick={() => {
                      onSelectFestival(festival);
                      setIsDrawerOpen(false);
                    }}
                  >
                    {/* Thumbnail */}
                    <div className="h-16 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-slate-800">
                      {festival.MAIN_IMG_THUMB ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={festival.MAIN_IMG_THUMB}
                          alt={festival.MAIN_TITLE}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <MapPin className="h-5 w-5 text-slate-600" />
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0 pr-6">
                      <span className="inline-block rounded-md bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-400 mb-1">
                        {festival.GUGUN_NM}
                      </span>
                      <h3 className="truncate text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">
                        {festival.MAIN_TITLE}
                      </h3>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">
                        {festival.USAGE_DAY_WEEK_AND_TIME || festival.USAGE_DAY || "일정 정보 없음"}
                      </p>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveBookmark(festival);
                      }}
                      className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-500 hover:bg-slate-800 hover:text-rose-400 transition-colors"
                      title="삭제"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
