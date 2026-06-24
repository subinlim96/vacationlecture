import { NextResponse } from "next/server";

export interface FestivalItem {
  UC_SEQ: number;
  MAIN_TITLE: string;
  GUGUN_NM: string;
  LAT: number;
  LNG: number;
  PLACE: string;
  TITLE: string;
  SUBTITLE: string;
  MAIN_PLACE: string;
  ADDR1: string;
  ADDR2: string;
  CNTCT_TEL: string;
  HOMEPAGE_URL: string;
  TRFC_INFO: string;
  USAGE_DAY: string;
  USAGE_DAY_WEEK_AND_TIME: string;
  USAGE_AMOUNT: string;
  MAIN_IMG_NORMAL: string;
  MAIN_IMG_THUMB: string;
  ITEMCNTNTS: string;
  MIDDLE_SIZE_RM1: string;
  CATEGORY: string; // New field for classification
}

// Helper function to dynamically classify festivals based on title & contents keywords
function getCategory(title: string, contents: string): string {
  const text = (title + " " + contents).toLowerCase();
  
  if (
    text.includes("바다") || 
    text.includes("해수욕장") || 
    text.includes("해변") || 
    text.includes("해양") || 
    text.includes("항구") || 
    text.includes("부산항") || 
    text.includes("어방") ||
    text.includes("선박")
  ) {
    return "해양/레저";
  }
  if (
    text.includes("맥주") || 
    text.includes("자갈치") || 
    text.includes("먹거리") || 
    text.includes("멸치") || 
    text.includes("미역") || 
    text.includes("음식") || 
    text.includes("푸드") ||
    text.includes("회비빔밥")
  ) {
    return "푸드/웰빙";
  }
  if (
    text.includes("역사") || 
    text.includes("읍성") || 
    text.includes("산성") || 
    text.includes("구포나루") || 
    text.includes("전통") || 
    text.includes("문화재") ||
    text.includes("임진왜란")
  ) {
    return "역사/전통";
  }
  if (
    text.includes("미술") || 
    text.includes("연등") || 
    text.includes("빛") || 
    text.includes("모래") || 
    text.includes("불꽃") || 
    text.includes("음악") || 
    text.includes("예술") || 
    text.includes("문화") || 
    text.includes("트리") ||
    text.includes("버스킹")
  ) {
    return "문화/예술";
  }
  return "기타/일반";
}

export async function GET() {
  const serviceKey = "D0DIKddJdz/cnvDEtx/u71cxIVzrlSXbkRLBTZrL6h95w+EOykgyUK1fqkZShBz5tewmrlSC7VzRJ4sl6NYAOA==";
  const url = `https://apis.data.go.kr/6260000/FestivalService/getFestivalKr?serviceKey=${encodeURIComponent(
    serviceKey
  )}&pageNo=1&numOfRows=100&resultType=json`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache response for 1 hour
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch from Busan API: ${response.statusText}`);
    }

    const data = await response.json();
    const rawItems = data.getFestivalKr?.item || [];

    // Clean data and normalize keys
    const items: FestivalItem[] = rawItems.map((item: any) => {
      // Regex to remove suffix like (한,영, 중간,중번,일) or (한, 영, 중간, 중번, 일)
      const cleanTitle = item.MAIN_TITLE
        ? item.MAIN_TITLE.replace(/\s*\(한\s*,\s*영\s*,\s*중간\s*,\s*중번\s*,\s*일\)/g, "")
            .replace(/\s*\(한\s*,\s*영\s*,\s*중간\s*,\s*중번\s*일\)/g, "")
            .replace(/\s*\(한.*?\)/g, "")
            .trim()
        : "";

      const contents = item.ITEMCNTNTS || "";

      return {
        UC_SEQ: Number(item.UC_SEQ),
        MAIN_TITLE: cleanTitle,
        GUGUN_NM: item.GUGUN_NM?.trim() || "",
        LAT: Number(item.LAT) || 0,
        LNG: Number(item.LNG) || 0,
        PLACE: item.PLACE || "",
        TITLE: item.TITLE || "",
        SUBTITLE: item.SUBTITLE || "",
        MAIN_PLACE: item.MAIN_PLACE || "",
        ADDR1: item.ADDR1 || "",
        ADDR2: item.ADDR2 || "",
        CNTCT_TEL: item.CNTCT_TEL || "",
        HOMEPAGE_URL: item.HOMEPAGE_URL || "",
        TRFC_INFO: item.TRFC_INFO || "",
        USAGE_DAY: item.USAGE_DAY || "",
        USAGE_DAY_WEEK_AND_TIME: item.USAGE_DAY_WEEK_AND_TIME || "",
        USAGE_AMOUNT: item.USAGE_AMOUNT || "",
        MAIN_IMG_NORMAL: item.MAIN_IMG_NORMAL || "",
        MAIN_IMG_THUMB: item.MAIN_IMG_THUMB || "",
        ITEMCNTNTS: contents,
        MIDDLE_SIZE_RM1: item.MIDDLE_SIZE_RM1 || "",
        CATEGORY: getCategory(cleanTitle, contents),
      };
    });

    return NextResponse.json({ success: true, items });
  } catch (error: any) {
    console.error("Busan API Fetch Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch data" },
      { status: 500 }
    );
  }
}
