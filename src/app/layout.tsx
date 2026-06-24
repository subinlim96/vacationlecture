import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Busan Festival Finder | 부산 축제 지도 & 정보 서비스",
  description: "부산광역시의 축제 정보를 한눈에 지도로 확인하고, 지역별/일정별 축제 정보를 탐색하세요. 즐겨찾기 보관함 및 상세 정보 안내 제공.",
  keywords: ["부산 축제", "부산 여행", "부산 가볼만한곳", "부산 축제 지도", "부산불꽃축제", "부산바다축제"],
  authors: [{ name: "Busan Festival Finder" }],
  openGraph: {
    title: "Busan Festival Finder | 부산 축제 지도 & 정보 서비스",
    description: "부산광역시의 축제 정보를 한눈에 지도로 확인하고, 지역별/일정별 축제 정보를 탐색하세요.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b0f19] text-[#f8fafc] font-sans">
        {children}
      </body>
    </html>
  );
}
