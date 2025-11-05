"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Vendor } from "@/lib/types/vendor";

export interface FilterState {
  search: string;
  segments: string[];
  countries: string[];
  tiers: string[];
  dataResidency: string[];
  usedInInsurance: string[]; // "yes" or "no"
}

interface FilterPanelProps {
  vendors: Vendor[];
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export default function FilterPanel({
  vendors,
  filters,
  onFilterChange,
}: FilterPanelProps) {
  // List of actual countries (filter out cities)
  const knownCountries = [
    "USA", "UK", "Germany", "France", "Canada", "India", "China", "Japan",
    "Australia", "Netherlands", "Switzerland", "Singapore", "Israel", "Norway",
    "Sweden", "Denmark", "Belgium", "Spain", "Italy", "Ireland", "Austria",
    "Finland", "Poland", "Czech Republic", "Portugal", "Greece", "Romania",
    "Hungary", "Brazil", "Mexico", "Argentina", "Chile", "Colombia", "Peru",
    "South Africa", "Nigeria", "Kenya", "Egypt", "UAE", "Saudi Arabia",
    "South Korea", "Taiwan", "Thailand", "Vietnam", "Malaysia", "Indonesia",
    "Philippines", "Pakistan", "Bangladesh", "Turkey", "Russia", "Ukraine",
    "New Zealand", "Luxembourg", "Iceland", "Cyprus"
  ];

  // Extract unique values
  const segments = Array.from(new Set(vendors.map((v) => v.segment))).sort();

  // Filter to show only actual countries
  const allCountries = Array.from(new Set(vendors.map((v) => v.hq_country).filter(Boolean)));
  const countries = allCountries
    .filter(country => knownCountries.includes(country))
    .sort();

  const tiers = Array.from(
    new Set(vendors.map((v) => v.tier_target).filter(Boolean))
  ).sort();
  const dataResidencyOptions = Array.from(
    new Set(vendors.map((v) => v.data_residency).filter(Boolean))
  ).sort();

  const toggleFilter = (
    category: keyof Omit<FilterState, "search">,
    value: string
  ) => {
    const current = filters[category];
    const newValues = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];

    onFilterChange({
      ...filters,
      [category]: newValues,
    });
  };

  const clearFilters = () => {
    onFilterChange({
      search: "",
      segments: [],
      countries: [],
      tiers: [],
      dataResidency: [],
      usedInInsurance: [],
    });
  };

  const hasActiveFilters =
    filters.search ||
    filters.segments.length > 0 ||
    filters.countries.length > 0 ||
    filters.tiers.length > 0 ||
    filters.dataResidency.length > 0 ||
    filters.usedInInsurance.length > 0;

  return (
    <Card className="h-full overflow-auto">
      <CardHeader>
        <CardTitle className="text-xl">Filters</CardTitle>
        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearFilters}
            className="mt-2"
          >
            Clear All
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search">Search Vendors</Label>
          <Input
            id="search"
            placeholder="Search by name..."
            value={filters.search}
            onChange={(e) =>
              onFilterChange({ ...filters, search: e.target.value })
            }
          />
        </div>

        {/* Segments */}
        <div className="space-y-2">
          <Label>Segment ({filters.segments.length})</Label>
          <div className="flex flex-wrap gap-2">
            {segments.map((segment) => {
              const isActive = filters.segments.includes(segment);
              return (
                <Badge
                  key={segment}
                  variant={isActive ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleFilter("segments", segment)}
                >
                  {segment}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Countries */}
        <div className="space-y-2">
          <Label>Country ({filters.countries.length})</Label>
          <div className="flex flex-wrap gap-2">
            {countries.map((country) => {
              const isActive = filters.countries.includes(country);
              return (
                <Badge
                  key={country}
                  variant={isActive ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleFilter("countries", country)}
                >
                  {country}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Tiers */}
        <div className="space-y-2">
          <Label>Target Tier ({filters.tiers.length})</Label>
          <div className="flex flex-wrap gap-2">
            {tiers.map((tier) => {
              const isActive = filters.tiers.includes(tier);
              return (
                <Badge
                  key={tier}
                  variant={isActive ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleFilter("tiers", tier)}
                >
                  {tier}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Data Residency */}
        <div className="space-y-2">
          <Label>Data Residency ({filters.dataResidency.length})</Label>
          <div className="flex flex-wrap gap-2">
            {dataResidencyOptions.map((option) => {
              const isActive = filters.dataResidency.includes(option);
              return (
                <Badge
                  key={option}
                  variant={isActive ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleFilter("dataResidency", option)}
                >
                  {option}
                </Badge>
              );
            })}
          </div>
        </div>

        {/* Used in Insurance */}
        <div className="space-y-2">
          <Label>Used in Insurance ({filters.usedInInsurance.length})</Label>
          <div className="flex flex-wrap gap-2">
            {["yes", "no"].map((option) => {
              const isActive = filters.usedInInsurance.includes(option);
              const label = option === "yes" ? "✓ Yes" : "✗ No";
              return (
                <Badge
                  key={option}
                  variant={isActive ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleFilter("usedInInsurance", option)}
                >
                  {label}
                </Badge>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
