import Papa from "papaparse";
import { Vendor } from "@/lib/types/vendor";

export async function loadVendors(): Promise<Vendor[]> {
  const response = await fetch("/data/vendors.csv");
  const csvText = await response.text();

  return new Promise((resolve, reject) => {
    Papa.parse<Vendor>(csvText, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => {
        // Filter out any rows that don't have valid coordinates
        const vendors = results.data.filter(
          (vendor) =>
            vendor.map_lat &&
            vendor.map_lng &&
            !isNaN(vendor.map_lat) &&
            !isNaN(vendor.map_lng)
        );
        resolve(vendors);
      },
      error: (error: Error) => {
        reject(error);
      },
    });
  });
}

// Helper function to get unique values for filters
export function getUniqueSegments(vendors: Vendor[]): string[] {
  return Array.from(new Set(vendors.map((v) => v.segment))).sort();
}

export function getUniqueCountries(vendors: Vendor[]): string[] {
  return Array.from(new Set(vendors.map((v) => v.hq_country))).sort();
}

export function getUniqueTiers(vendors: Vendor[]): string[] {
  return Array.from(new Set(vendors.map((v) => v.tier_target).filter(Boolean))).sort();
}

export function getUniqueDataResidency(vendors: Vendor[]): string[] {
  return Array.from(new Set(vendors.map((v) => v.data_residency).filter(Boolean))).sort();
}
