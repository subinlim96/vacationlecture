"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Map, List, HelpCircle } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FilterBar from "@/components/FilterBar";
import FestivalCard, { FestivalCardSkeleton } from "@/components/FestivalCard";
import FestivalDetailModal from "@/components/FestivalDetailModal";
import { FestivalItem } from "@/app/api/festivals/route";
import { MapPlaceholder } from "@/components/MapPlaceholder";

// Dynamic import for Leaflet map to avoid server-side window undefined crashes
const FestivalMap = dynamic(() => import("@/components/FestivalMap"), {
  ssr: false,
  loading: () => <MapPlaceholder />,
});

export default function Home() {
  const [festivals, setFestivals] = useState<FestivalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("전체");
  const [selectedCategory, setSelectedCategory] = useState("전체"); // New state
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState("default");
  const [bookmarks, setBookmarks] = useState<FestivalItem[]>([]);
  const [selectedFestival, setSelectedFestival] = useState<FestivalItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "map">("list"); // Mobile responsive view toggle

  // Fetch festivals from local API route proxy
  useEffect(() => {
    async function loadFestivals() {
      try {
        const res = await fetch("/api/festivals");
        const data = await res.json();
        if (data.success) {
          setFestivals(data.items);
        } else {
          console.error("API error:", data.error);
        }
      } catch (err) {
        console.error("Failed to load festivals:", err);
      } finally {
        setLoading(false);
      }
    }
    loadFestivals();
  }, []);

  // Load bookmarks from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("busan_festival_bookmarks");
    if (saved) {
      try {
        setBookmarks(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse bookmarks", err);
      }
    }
  }, []);

  // Handle bookmark additions / deletions
  const handleBookmarkToggle = (festival: FestivalItem) => {
    let updated: FestivalItem[];
    const exists = bookmarks.some((b) => b.UC_SEQ === festival.UC_SEQ);
    
    if (exists) {
      updated = bookmarks.filter((b) => b.UC_SEQ !== festival.UC_SEQ);
    } else {
      updated = [...bookmarks, festival];
    }
    
    setBookmarks(updated);
    localStorage.setItem("busan_festival_bookmarks", JSON.stringify(updated));
  };

  const handleRemoveBookmark = (festival: FestivalItem) => {
    const updated = bookmarks.filter((b) => b.UC_SEQ !== festival.UC_SEQ);
    setBookmarks(updated);
    localStorage.setItem("busan_festival_bookmarks", JSON.stringify(updated));
  };

  // Helper to extract numeric date for calendar sorting
  const getSortDate = (text: string) => {
    const match = text.match(/(\d{4})[.\-\s]+(\d{1,2})[.\-\s]+(\d{1,2})/);
    if (match) {
      return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])).getTime();
    }
    const matchMonthOnly = text.match(/(\d{4})[.\-\s]+(\d{1,2})/);
    if (matchMonthOnly) {
      return new Date(Number(matchMonthOnly[1]), Number(matchMonthOnly[2]) - 1, 1).getTime();
    }
    return Infinity; // Push undated ones to the bottom
  };

  // Filter items
  const filteredFestivals = festivals
    .filter((item) => {
      // 1. Search Query Filter
      const matchSearch =
        item.MAIN_TITLE.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.TITLE.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.PLACE.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ITEMCNTNTS.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. District Filter
      const matchDistrict =
        selectedDistrict === "전체" || item.GUGUN_NM === selectedDistrict;

      // 3. Free Admission Filter
      const isFree =
        item.USAGE_AMOUNT.includes("무료") ||
        item.USAGE_AMOUNT.trim() === "" ||
        item.USAGE_AMOUNT === "0" ||
        item.USAGE_AMOUNT === "0원";
      const matchFree = !showFreeOnly || isFree;

      // 4. Category Filter
      const matchCategory =
        selectedCategory === "전체" || item.CATEGORY === selectedCategory;

      return matchSearch && matchDistrict && matchFree && matchCategory;
    })
    // Sort items
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.MAIN_TITLE.localeCompare(b.MAIN_TITLE, "ko-KR");
      }
      if (sortBy === "date") {
        const dateA = getSortDate(a.USAGE_DAY_WEEK_AND_TIME || a.USAGE_DAY);
        const dateB = getSortDate(b.USAGE_DAY_WEEK_AND_TIME || b.USAGE_DAY);
        return dateA - dateB;
      }
      return 0; // default order from API
    });

  const handleSelectFestival = (festival: FestivalItem) => {
    setSelectedFestival(festival);
    setIsModalOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0f19]">
      {/* Dynamic Header */}
      <Header
        bookmarks={bookmarks}
        onRemoveBookmark={handleRemoveBookmark}
        onSelectFestival={handleSelectFestival}
      />

      {/* Hero Banner Section */}
      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={festivals.length}
        filteredCount={filteredFestivals.length}
      />

      {/* Main Body Layout */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pb-24 z-10">
        
        {/* Dynamic Filter Controls */}
        <section className="mb-8">
          <FilterBar
            selectedDistrict={selectedDistrict}
            onDistrictChange={setSelectedDistrict}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            showFreeOnly={showFreeOnly}
            onShowFreeOnlyChange={setShowFreeOnly}
          />
        </section>

        {/* Dashboard Panels (Split list & map on desktop) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Festival catalog grid (Col-span 7) */}
          <div
            className={`lg:col-span-7 space-y-6 ${
              viewMode === "map" ? "hidden lg:block" : "block"
            }`}
          >
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <FestivalCardSkeleton key={idx} />
                ))}
              </div>
            ) : filteredFestivals.length === 0 ? (
              <div className="flex h-96 flex-col items-center justify-center rounded-3xl bg-slate-900/20 border border-slate-800/80 p-8 text-center">
                <HelpCircle className="h-12 w-12 text-slate-700 mb-3" />
                <h3 className="text-lg font-bold text-white">매칭되는 축제가 없습니다</h3>
                <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xs">
                  검색 키워드를 바꾸거나 다른 필터를 선택해보세요.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredFestivals.map((festival) => (
                  <FestivalCard
                    key={festival.UC_SEQ}
                    festival={festival}
                    isBookmarked={bookmarks.some((b) => b.UC_SEQ === festival.UC_SEQ)}
                    onBookmarkToggle={handleBookmarkToggle}
                    onSelect={handleSelectFestival}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Sticky Map (Col-span 5) */}
          <div
            className={`lg:col-span-5 h-[50vh] lg:h-[70vh] lg:sticky lg:top-28 ${
              viewMode === "list" ? "hidden lg:block" : "block"
            }`}
          >
            <FestivalMap
              festivals={filteredFestivals}
              selectedFestival={selectedFestival}
              onSelectFestival={handleSelectFestival}
            />
          </div>

        </section>
      </main>

      {/* Floating Bottom View Toggle (Mobile only) */}
      <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 lg:hidden">
        <button
          onClick={() => setViewMode(viewMode === "list" ? "map" : "list")}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-cyan-500/20 active:scale-95 transition-all cursor-pointer"
        >
          {viewMode === "list" ? (
            <>
              <Map className="h-4.5 w-4.5" />
              <span>지도로 보기</span>
            </>
          ) : (
            <>
              <List className="h-4.5 w-4.5" />
              <span>리스트로 보기</span>
            </>
          )}
        </button>
      </div>

      {/* Detail Overlay Modal */}
      <FestivalDetailModal
        festival={selectedFestival}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedFestival(null);
        }}
        isBookmarked={
          selectedFestival
            ? bookmarks.some((b) => b.UC_SEQ === selectedFestival.UC_SEQ)
            : false
        }
        onBookmarkToggle={handleBookmarkToggle}
      />
    </div>
  );
}
