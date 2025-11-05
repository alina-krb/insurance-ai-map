"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Vendor } from "@/lib/types/vendor";
import { getCompanyLogoUrl } from "@/lib/logo";

type SortField = "name" | "segment" | "hq_country" | "tier_target" | "used_in_insurance";
type SortDirection = "asc" | "desc";

interface VendorTableProps {
  vendors: Vendor[];
}

export default function VendorTable({ vendors }: VendorTableProps) {
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedVendors = [...vendors].sort((a, b) => {
    let aValue = a[sortField] || "";
    let bValue = b[sortField] || "";

    if (typeof aValue === "string") {
      aValue = aValue.toLowerCase();
    }
    if (typeof bValue === "string") {
      bValue = bValue.toLowerCase();
    }

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <span className="text-gray-400 ml-1">↕</span>;
    }
    return <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <div className="rounded-md border bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">Logo</TableHead>
            <TableHead
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => handleSort("name")}
            >
              Company <SortIcon field="name" />
            </TableHead>
            <TableHead
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => handleSort("segment")}
            >
              Segment <SortIcon field="segment" />
            </TableHead>
            <TableHead
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => handleSort("hq_country")}
            >
              Location <SortIcon field="hq_country" />
            </TableHead>
            <TableHead
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => handleSort("tier_target")}
            >
              Tier <SortIcon field="tier_target" />
            </TableHead>
            <TableHead>Pricing</TableHead>
            <TableHead>Data Residency</TableHead>
            <TableHead
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => handleSort("used_in_insurance")}
            >
              Insurance <SortIcon field="used_in_insurance" />
            </TableHead>
            <TableHead>Website</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedVendors.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                No vendors found matching your filters
              </TableCell>
            </TableRow>
          ) : (
            sortedVendors.map((vendor) => {
              const logoUrl = getCompanyLogoUrl(vendor);
              return (
                <TableRow key={vendor.id}>
                  <TableCell>
                    <img
                      src={logoUrl}
                      alt={`${vendor.name} logo`}
                      className="w-8 h-8 object-contain rounded"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `data:image/svg+xml;base64,${btoa(`
                          <svg width="32" height="32" xmlns="http://www.w3.org/2000/svg">
                            <rect width="32" height="32" fill="#e5e7eb"/>
                            <text x="50%" y="50%" text-anchor="middle" dy=".35em" font-family="Arial" font-size="16" fill="#6b7280">${vendor.name[0]}</text>
                          </svg>
                        `)}`;
                      }}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{vendor.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">
                      {vendor.segment}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[200px]">
                    <div className="truncate" title={vendor.hq_address || `${vendor.hq_city}, ${vendor.hq_country}`}>
                      {vendor.hq_address || `${vendor.hq_city}, ${vendor.hq_country}`}
                    </div>
                  </TableCell>
                  <TableCell>
                    {vendor.tier_target ? (
                      <Badge variant="secondary" className="text-xs">
                        {vendor.tier_target}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {vendor.pricing_model}
                  </TableCell>
                  <TableCell>
                    {vendor.data_residency ? (
                      <Badge variant="outline" className="text-xs">
                        {vendor.data_residency}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {vendor.used_in_insurance === "yes" ? (
                      <Badge className="bg-green-500 text-white text-xs">✓ Yes</Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs">✗ No</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {vendor.website && (
                      <a
                        href={vendor.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Visit →
                      </a>
                    )}
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
