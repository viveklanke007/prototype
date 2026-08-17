"use client";

import React, { useState } from "react";
import { 
  Search, 
  SlidersHorizontal, 
  X, 
  RotateCcw, 
  MapPin, 
  Home, 
  IndianRupee, 
  BedDouble, 
  CheckCircle2,
  ChevronDown
} from "lucide-react";

export interface FilterState {
  searchQuery: string;
  purpose: string;
  location: string;
  propertyType: string;
  priceRange: string;
  bedrooms: string;
  possessionStatus: string;
  sortBy: string;
}

interface PropertySearchFilterProps {
  filters: FilterState;
  onChange: (newFilters: FilterState) => void;
  onReset: () => void;
  totalResults: number;
}

export default function PropertySearchFilter({
  filters,
  onChange,
  onReset,
  totalResults
}: PropertySearchFilterProps) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const locations = [
    "All Locations",
    "Talegaon Dabhade",
    "Somatane",
    "Vadgaon",
    "Dehu Road",
    "Urse",
    "Gahunje"
  ];

  const propertyTypes = [
    "All Types",
    "Apartment",
    "Villa",
    "Plot",
    "Commercial",
    "Penthouse"
  ];

  const priceRanges = [
    { label: "Any Budget", value: "all" },
    { label: "Under ₹30 Lakhs", value: "under-30l" },
    { label: "₹30L – ₹60 Lakhs", value: "30l-60l" },
    { label: "₹60L – ₹1 Crore", value: "60l-1cr" },
    { label: "₹1 Crore+", value: "above-1cr" },
  ];

  const bedroomOptions = [
    { label: "Any BHK", value: "all" },
    { label: "1 BHK", value: "1" },
    { label: "2 BHK", value: "2" },
    { label: "3 BHK", value: "3" },
    { label: "4+ BHK", value: "4" },
  ];

  const possessionOptions = [
    { label: "Any Status", value: "all" },
    { label: "Ready to Move", value: "Ready to Move" },
    { label: "Under Construction", value: "Under Construction" },
  ];

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    onChange({
      ...filters,
      [key]: value
    });
  };

  const hasActiveFilters = 
    filters.searchQuery !== "" ||
    filters.purpose !== "all" ||
    filters.location !== "All Locations" ||
    filters.propertyType !== "All Types" ||
    filters.priceRange !== "all" ||
    filters.bedrooms !== "all" ||
    filters.possessionStatus !== "all";

  const FilterContent = (
    <div className="space-y-6">
      {/* Purpose Toggle Tabs */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#535D70] mb-2">
          Purpose
        </label>
        <div className="grid grid-cols-3 gap-1 bg-[#F4F3ED] p-1 rounded-lg">
          {["all", "Buy", "Rent"].map((tab) => (
            <button
              key={tab}
              onClick={() => handleFilterChange("purpose", tab)}
              className={`py-2 text-xs font-semibold rounded-md transition-all ${
                filters.purpose === tab
                  ? "bg-[#0E1E2E] text-white shadow-sm"
                  : "text-[#535D70] hover:text-[#0E1E2E]"
              }`}
            >
              {tab === "all" ? "All" : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Location Filter */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#535D70] mb-2">
          <MapPin className="w-3.5 h-3.5 text-[#C09028]" />
          Location
        </label>
        <select
          value={filters.location}
          onChange={(e) => handleFilterChange("location", e.target.value)}
          className="w-full text-xs font-medium bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-[#181D27] focus:outline-none focus:border-[#0E1E2E]"
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Property Type Filter */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#535D70] mb-2">
          <Home className="w-3.5 h-3.5 text-[#C09028]" />
          Property Type
        </label>
        <select
          value={filters.propertyType}
          onChange={(e) => handleFilterChange("propertyType", e.target.value)}
          className="w-full text-xs font-medium bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-[#181D27] focus:outline-none focus:border-[#0E1E2E]"
        >
          {propertyTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#535D70] mb-2">
          <IndianRupee className="w-3.5 h-3.5 text-[#C09028]" />
          Budget Range
        </label>
        <div className="space-y-1.5">
          {priceRanges.map((range) => (
            <label
              key={range.value}
              className={`flex items-center justify-between p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                filters.priceRange === range.value
                  ? "border-[#0E1E2E] bg-[#0E1E2E]/5 font-semibold text-[#0E1E2E]"
                  : "border-gray-200 hover:bg-gray-50 text-gray-700"
              }`}
            >
              <span>{range.label}</span>
              <input
                type="radio"
                name="priceRange"
                value={range.value}
                checked={filters.priceRange === range.value}
                onChange={(e) => handleFilterChange("priceRange", e.target.value)}
                className="accent-[#0E1E2E]"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Bedrooms / BHK */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#535D70] mb-2">
          <BedDouble className="w-3.5 h-3.5 text-[#C09028]" />
          Bedrooms (BHK)
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {bedroomOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleFilterChange("bedrooms", opt.value)}
              className={`py-2 px-1 text-xs font-semibold rounded-lg border transition-all text-center ${
                filters.bedrooms === opt.value
                  ? "bg-[#0E1E2E] text-white border-[#0E1E2E]"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Possession Status */}
      <div>
        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#535D70] mb-2">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#C09028]" />
          Availability / Possession
        </label>
        <select
          value={filters.possessionStatus}
          onChange={(e) => handleFilterChange("possessionStatus", e.target.value)}
          className="w-full text-xs font-medium bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-[#181D27] focus:outline-none focus:border-[#0E1E2E]"
        >
          {possessionOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Reset Filters CTA */}
      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="w-full py-2.5 px-3 rounded-lg border border-gray-300 hover:border-gray-400 text-xs font-semibold text-gray-700 flex items-center justify-center gap-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Top Search Bar & Sort Row */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by project, area, or keyword..."
            value={filters.searchQuery}
            onChange={(e) => handleFilterChange("searchQuery", e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E] bg-white"
          />
          {filters.searchQuery && (
            <button
              onClick={() => handleFilterChange("searchQuery", "")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Right side controls: Count, Mobile Filter Trigger & Sort dropdown */}
        <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-3">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 py-2 px-3.5 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-800 shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#C09028]" />
            Filters
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-[#C09028]" />
            )}
          </button>

          {/* Results count text */}
          <span className="text-xs text-[#535D70] font-medium hidden sm:inline-block">
            <strong className="text-[#0E1E2E]">{totalResults}</strong> Properties
          </span>

          {/* Sort By */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#7E8B9F] hidden sm:inline-block">Sort:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange("sortBy", e.target.value)}
              className="text-xs font-medium border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0E1E2E]"
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="area-large">Area: Largest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Desktop Filter Sidebar wrapper */}
      <div className="hidden lg:block w-72 bg-white p-5 rounded-xl border border-gray-200 shadow-sm shrink-0 self-start sticky top-24">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#C09028]" />
            <h3 className="font-serif font-bold text-base text-[#0E1E2E]">Filters</h3>
          </div>
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="text-[11px] text-[#C09028] hover:underline font-semibold"
            >
              Clear All
            </button>
          )}
        </div>
        {FilterContent}
      </div>

      {/* Mobile Filter Modal / Bottom Sheet */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative mt-auto w-full max-h-[85vh] bg-white rounded-t-2xl shadow-2xl flex flex-col overflow-hidden z-10 animate-in slide-in-from-bottom duration-200">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#C09028]" />
                <h3 className="font-serif font-bold text-base text-[#0E1E2E]">Filter Properties</h3>
              </div>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 text-gray-500 hover:text-gray-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1">
              {FilterContent}
            </div>

            <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center gap-3">
              <button
                onClick={() => {
                  onReset();
                  setMobileFilterOpen(false);
                }}
                className="w-1/3 py-2.5 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 text-xs font-semibold text-white bg-[#0E1E2E] rounded-lg shadow-sm"
              >
                Show {totalResults} Properties
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
