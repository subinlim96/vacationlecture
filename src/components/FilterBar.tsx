"use client";

import { SlidersHorizontal, Check } from "lucide-react";

interface FilterBarProps {
  selectedDistrict: string;
  onDistrictChange: (district: string) => void;
  selectedCategory: string; // New prop
  onCategoryChange: (category: string) => void; // New prop
  sortBy: string;
  onSortByChange: (sort: string) => void;
  showFreeOnly: boolean;
  onShowFreeOnlyChange: (free: boolean) => void;
}

const DISTRICTS = [
  "전체",
  "강서구",
  "금정구",
  "기장군",
  "남구",
  "동구",
  "동래구",
  "부산진구",
  "북구",
  "사상구",
  "사하구",
  "서구",
  "수영구",
  "연제구",
  "영도구",
  "중구",
  "해운대구",
];

const CATEGORIES = [
  "전체",
  "문화/예술",
  "해양/레저",
  "역사/전통",
  "푸드/웰빙",
  "기타/일반",
];

export default function FilterBar({
  selectedDistrict,
  onDistrictChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortByChange,
  showFreeOnly,
  onShowFreeOnlyChange,
}: FilterBarProps) {
  return (
    <div className="w-full space-y-6">
      {/* District Selectors */}
      <div>
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          지역구 선택
        </h3>
        <div className="flex flex-wrap gap-2">
          {DISTRICTS.map((district) => {
            const isSelected = selectedDistrict === district;
            return (
              <button
                key={district}
                onClick={() => onDistrictChange(district)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-cyan-500 to-indigo-500 text-white border-transparent shadow-md shadow-cyan-500/10 scale-105"
                    : "bg-slate-900/40 text-slate-300 border-slate-800/80 hover:bg-slate-800/60 hover:text-white"
                }`}
              >
                {district}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Selectors */}
      <div>
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          테마 카테고리
        </h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-medium border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent shadow-md shadow-purple-500/10 scale-105"
                    : "bg-slate-900/40 text-slate-300 border-slate-800/80 hover:bg-slate-800/60 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Advanced filters & Sorting */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-slate-800/50">
        {/* Toggle option */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onShowFreeOnlyChange(!showFreeOnly)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium border transition-all cursor-pointer ${
              showFreeOnly
                ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                : "bg-slate-900/40 text-slate-400 border-slate-800/80 hover:text-slate-200"
            }`}
          >
            <div
              className={`flex h-4 w-4 items-center justify-center rounded border transition-all ${
                showFreeOnly ? "border-cyan-400 bg-cyan-400 text-slate-950" : "border-slate-600"
              }`}
            >
              {showFreeOnly && <Check className="h-3 w-3 stroke-[3]" />}
            </div>
            <span>무료 입장만 보기</span>
          </button>
        </div>

        {/* Sorting options */}
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="h-4 w-4 text-slate-400" />
          <span className="text-xs text-slate-400">정렬:</span>
          <div className="inline-flex rounded-xl bg-slate-900/60 p-0.5 border border-slate-800/80">
            {[
              { id: "default", label: "기본순" },
              { id: "name", label: "가나다순" },
              { id: "date", label: "날짜순" },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => onSortByChange(option.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  sortBy === option.id
                    ? "bg-slate-800 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
