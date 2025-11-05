"use client";

import { useEffect, useState } from "react";
import { Vendor } from "@/lib/types/vendor";
import { getCompanyLogoUrl } from "@/lib/logo";

// Dynamically import leaflet components (client-side only)
let MapContainer: any;
let TileLayer: any;
let Marker: any;
let Popup: any;
let L: any;

if (typeof window !== "undefined") {
  const reactLeaflet = require("react-leaflet");
  MapContainer = reactLeaflet.MapContainer;
  TileLayer = reactLeaflet.TileLayer;
  Marker = reactLeaflet.Marker;
  Popup = reactLeaflet.Popup;
  L = require("leaflet");

  // Fix for default marker icons in Next.js
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  });
}

// Segment color mapping
const SEGMENT_COLORS: Record<string, string> = {
  "CCaaS/ConvAI": "#3b82f6", // blue
  VoiceAI: "#10b981", // green
  Marketing: "#f59e0b", // amber
  CDP: "#8b5cf6", // violet
  "OSS/Infra": "#ef4444", // red
  Observability: "#06b6d4", // cyan
  "Voice QA": "#ec4899", // pink
  Telephony: "#6366f1", // indigo
  "Sovereign/EU": "#14b8a6", // teal
  default: "#64748b", // slate
};

function getSegmentColor(segment: string): string {
  return SEGMENT_COLORS[segment] || SEGMENT_COLORS.default;
}

// Create custom colored marker
function createColoredIcon(color: string) {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="background-color: ${color}; width: 25px; height: 25px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
    iconSize: [25, 25],
    iconAnchor: [12, 25],
    popupAnchor: [0, -25],
  });
}

interface VendorMapProps {
  vendors: Vendor[];
}

export default function VendorMap({ vendors }: VendorMapProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="w-full h-full bg-muted flex items-center justify-center">
        <p className="text-muted-foreground">Loading map...</p>
      </div>
    );
  }

  return (
    <MapContainer
      center={[40, -20]}
      zoom={3}
      className="w-full h-full"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {vendors.map((vendor) => {
        const logoUrl = getCompanyLogoUrl(vendor);
        return (
          <Marker
            key={vendor.id}
            position={[vendor.map_lat, vendor.map_lng]}
            icon={createColoredIcon(getSegmentColor(vendor.segment))}
          >
            <Popup maxWidth={300}>
              <div className="p-3 min-w-[250px]">
                {/* Logo and Title */}
                <div className="flex items-start gap-3 mb-3 pb-3 border-b">
                  <img
                    src={logoUrl}
                    alt={`${vendor.name} logo`}
                    className="w-12 h-12 object-contain rounded flex-shrink-0 bg-white"
                    onError={(e) => {
                      // Fallback for broken images
                      const target = e.target as HTMLImageElement;
                      target.src = `data:image/svg+xml;base64,${btoa(`
                        <svg width="48" height="48" xmlns="http://www.w3.org/2000/svg">
                          <rect width="48" height="48" fill="#e5e7eb"/>
                          <text x="50%" y="50%" text-anchor="middle" dy=".35em" font-family="Arial" font-size="20" fill="#6b7280">${vendor.name[0]}</text>
                        </svg>
                      `)}`;
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-base mb-1 line-clamp-2">
                      {vendor.name}
                    </h3>
                    <span
                      className="px-2 py-0.5 rounded text-white text-xs inline-block"
                      style={{ backgroundColor: getSegmentColor(vendor.segment) }}
                    >
                      {vendor.segment}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-start">
                    <span className="font-semibold min-w-[80px]">Address:</span>
                    <span className="text-gray-700">
                      {vendor.hq_address || `${vendor.hq_city}, ${vendor.hq_country}`}
                    </span>
                  </div>
                  {vendor.tier_target && (
                    <div className="flex items-start">
                      <span className="font-semibold min-w-[80px]">Tier:</span>
                      <span className="text-gray-700">{vendor.tier_target}</span>
                    </div>
                  )}
                  <div className="flex items-start">
                    <span className="font-semibold min-w-[80px]">Pricing:</span>
                    <span className="text-gray-700">{vendor.pricing_model}</span>
                  </div>
                  {vendor.data_residency && (
                    <div className="flex items-start">
                      <span className="font-semibold min-w-[80px]">Data:</span>
                      <span className="text-gray-700">{vendor.data_residency}</span>
                    </div>
                  )}
                </div>

                {/* Visit Website Button */}
                {vendor.website && (
                  <a
                    href={vendor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-3 pt-3 border-t text-center text-blue-600 hover:text-blue-800 font-medium text-sm hover:underline"
                  >
                    Visit Website →
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
