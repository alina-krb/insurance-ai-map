"use client";

import { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { loadVendors } from "@/lib/data/vendors";
import { Vendor } from "@/lib/types/vendor";
import FilterPanel, { FilterState } from "@/components/filters/filter-panel";
import { applyFilters } from "@/lib/filters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import VendorTable from "@/components/table/vendor-table";

const VendorMap = dynamic(() => import("@/components/map/vendor-map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Loading map...</p>
    </div>
  ),
});

type ViewMode = "map" | "table";

export default function Home() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("map");
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    segments: [],
    countries: [],
    tiers: [],
    dataResidency: [],
    usedInInsurance: [],
  });

  useEffect(() => {
    loadVendors()
      .then(setVendors)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredVendors = useMemo(() => {
    return applyFilters(vendors, filters);
  }, [vendors, filters]);

  return (
    <main className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-background p-4">
        <div className="max-w-full mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold">
              GenAI Insurance Vendor Map
            </h1>
            {/* View Toggle */}
            <div className="flex gap-2">
              <Button
                variant={viewMode === "map" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("map")}
              >
                🗺️ Map View
              </Button>
              <Button
                variant={viewMode === "table" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("table")}
              >
                📊 Table View
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>
              Showing <Badge variant="secondary">{filteredVendors.length}</Badge> of{" "}
              <Badge variant="outline">{vendors.length}</Badge> vendors
            </span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Filter Sidebar */}
        <div className="w-80 border-r overflow-auto">
          {!loading && (
            <FilterPanel
              vendors={vendors}
              filters={filters}
              onFilterChange={setFilters}
            />
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 relative overflow-auto">
          {loading ? (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <p className="text-muted-foreground">Loading vendors...</p>
            </div>
          ) : viewMode === "map" ? (
            <VendorMap vendors={filteredVendors} />
          ) : (
            <div className="p-4 h-full">
              <VendorTable vendors={filteredVendors} />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
