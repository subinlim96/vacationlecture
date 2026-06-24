"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { Compass, MapPin } from "lucide-react";
import { FestivalItem } from "@/app/api/festivals/route";

interface FestivalMapProps {
  festivals: FestivalItem[];
  selectedFestival: FestivalItem | null;
  onSelectFestival: (festival: FestivalItem) => void;
}

// Custom Leaflet DivIcon for premium glowing pulse effect
const createCustomIcon = (isActive: boolean) => {
  return L.divIcon({
    html: `
      <div class="relative flex items-center justify-center">
        <div class="absolute h-6 w-6 rounded-full ${
          isActive ? "bg-cyan-400 animate-ping opacity-60" : "bg-indigo-400 opacity-20"
        } transition-all"></div>
        <div class="relative h-3.5 w-3.5 rounded-full border-2 border-slate-950 shadow-md ${
          isActive ? "bg-cyan-400 scale-125" : "bg-indigo-500"
        } transition-all duration-300"></div>
      </div>
    `,
    className: "custom-leaflet-marker",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

// Sub-component to handle map camera movements and FlyTo triggers
function MapController({ center }: { center: [number, number] | null }) {
  const map = useMap();

  useEffect(() => {
    if (center) {
      map.flyTo(center, 14, {
        duration: 1.5,
        easeLinearity: 0.25,
      });
    }
  }, [center, map]);

  return null;
}

export default function FestivalMap({
  festivals,
  selectedFestival,
  onSelectFestival,
}: FestivalMapProps) {
  // Default coordinates: Busan City Hall
  const defaultCenter: [number, number] = [35.179554, 129.075641];
  
  // Center is the selected festival coordinates, or default if none
  const activeCenter: [number, number] | null = selectedFestival
    ? [selectedFestival.LAT, selectedFestival.LNG]
    : null;

  // Filter out invalid coordinates
  const validFestivals = festivals.filter(
    (f) => f.LAT && f.LNG && f.LAT > 34 && f.LAT < 36 && f.LNG > 128 && f.LNG < 130
  );

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-slate-800 bg-[#0b0f19] shadow-inner">
      <MapContainer
        center={defaultCenter}
        zoom={11}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        {/* Dark Matter theme map tiles from CartoDB */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {/* Dynamic camera navigation */}
        <MapController center={activeCenter} />

        {/* Render markers */}
        {validFestivals.map((festival) => {
          const isActive = selectedFestival?.UC_SEQ === festival.UC_SEQ;
          return (
            <Marker
              key={festival.UC_SEQ}
              position={[festival.LAT, festival.LNG]}
              icon={createCustomIcon(isActive)}
              eventHandlers={{
                click: () => {
                  onSelectFestival(festival);
                },
              }}
            >
              <Popup className="premium-popup">
                <div className="p-1 space-y-2 max-w-[200px]">
                  <span className="inline-block rounded bg-cyan-500/10 px-1 py-0.5 text-[9px] font-bold text-cyan-400">
                    {festival.GUGUN_NM}
                  </span>
                  <h4 className="text-xs font-bold text-white line-clamp-2">
                    {festival.MAIN_TITLE}
                  </h4>
                  <p className="text-[10px] text-slate-400 truncate">
                    {festival.MAIN_PLACE || festival.PLACE}
                  </p>
                  <button
                    onClick={() => onSelectFestival(festival)}
                    className="w-full text-center mt-1 py-1 rounded bg-slate-800 text-[10px] text-cyan-400 font-bold hover:bg-slate-700 transition-colors"
                  >
                    상세보기
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Floating map overlay legend */}
      <div className="absolute bottom-4 left-4 z-[400] rounded-xl bg-slate-950/80 px-3 py-2 text-[10px] text-slate-400 backdrop-blur-md border border-slate-800 pointer-events-none">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            <span>일반 축제 위치</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>선택한 축제 위치</span>
          </div>
        </div>
      </div>
    </div>
  );
}
