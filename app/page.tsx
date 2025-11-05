"use client";

import { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { loadVendors } from "@/lib/data/vendors";
import { Vendor } from "@/lib/types/vendor";
import FilterPanel, { FilterState } from "@/components/filters/filter-panel";
import { applyFilters } from "@/lib/filters";
import { Badge } from "@/components/ui/badge";

const VendorMap = dynamic(() => import("@/components/map/vendor-map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Loading map...</p>
    </div>
  ),
});

export default function Home() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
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
          <h1 className="text-3xl font-bold mb-1">
            GenAI Insurance Vendor Map
          </h1>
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

        {/* Map */}
        <div className="flex-1 relative">
          {loading ? (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <p className="text-muted-foreground">Loading vendors...</p>
            </div>
          ) : (
            <VendorMap vendors={filteredVendors} />
          )}
        </div>
      </div>
    </main>
  );
}
