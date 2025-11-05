import { Vendor } from "./types/vendor";
import { FilterState } from "@/components/filters/filter-panel";

export function applyFilters(vendors: Vendor[], filters: FilterState): Vendor[] {
  return vendors.filter((vendor) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        vendor.name.toLowerCase().includes(searchLower) ||
        vendor.segment.toLowerCase().includes(searchLower) ||
        vendor.hq_city.toLowerCase().includes(searchLower) ||
        vendor.hq_country.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;
    }

    // Segment filter
    if (filters.segments.length > 0) {
      if (!filters.segments.includes(vendor.segment)) return false;
    }

    // Country filter
    if (filters.countries.length > 0) {
      if (!filters.countries.includes(vendor.hq_country)) return false;
    }

    // Tier filter
    if (filters.tiers.length > 0) {
      if (!filters.tiers.includes(vendor.tier_target)) return false;
    }

    // Data residency filter
    if (filters.dataResidency.length > 0) {
      if (!filters.dataResidency.includes(vendor.data_residency)) return false;
    }

    // Used in Insurance filter
    if (filters.usedInInsurance.length > 0) {
      if (!filters.usedInInsurance.includes(vendor.used_in_insurance)) return false;
    }

    return true;
  });
}
