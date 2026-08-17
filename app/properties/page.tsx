"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PROPERTIES_DATA } from "@/data/properties";
import PropertyCard from "@/components/properties/PropertyCard";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

function PropertiesCatalogContent() {
  const searchParams = useSearchParams();
  const initialPurpose = searchParams.get("purpose") || "All";

  const [selectedPurpose, setSelectedPurpose] = useState<string>(initialPurpose);
  const [selectedLocation, setSelectedLocation] = useState<string>("All Locations");

  const locations = [
    "All Locations",
    "Talegaon Dabhade",
    "Somatane",
    "Vadgaon",
    "Gahunje",
    "Talegaon"
  ];

  const filteredProperties = useMemo(() => {
    return PROPERTIES_DATA.filter((p) => {
      // Purpose filter
      if (selectedPurpose !== "All") {
        if (selectedPurpose === "Buy" && p.purpose !== "Buy") return false;
        if (selectedPurpose === "Rent" && p.purpose !== "Rent") return false;
        if (selectedPurpose === "Commercial" && p.propertyType !== "Commercial") return false;
      }

      // Location filter
      if (selectedLocation !== "All Locations") {
        if (!p.location.toLowerCase().includes(selectedLocation.toLowerCase())) {
          return false;
        }
      }

      return true;
    });
  }, [selectedPurpose, selectedLocation]);

  const waNotFoundUrl = getWhatsAppLink(
    COMPANY_INFO.whatsappNumber,
    "Hi Talegaon Properties, I'm looking for a specific property in Talegaon. Can you assist me?"
  );

  return (
    <div className="bg-[#FAF5EF] min-h-screen py-12 sm:py-16 text-[#181E19]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#1B5E20]">
            Properties
          </h1>
          <p className="text-xs sm:text-sm text-[#4E5D50] mt-1">
            Explore homes and properties selected for you.
          </p>
        </div>

        {/* 3 Simple Filters Bar */}
        <div className="bg-[#FFFDFB] p-4 sm:p-5 rounded-lg border border-[#E8DBC9] mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-subtle">
          {/* Purpose Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
            {["All", "Buy", "Rent", "Commercial"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedPurpose(tab)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap ${
                  selectedPurpose === tab
                    ? "bg-[#1B5E20] text-white shadow-sm"
                    : "bg-[#F5ECE1] text-[#4E5D50] hover:text-[#1B5E20] hover:bg-[#EBDDCB]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Location Filter */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-[#4E5D50] font-medium uppercase tracking-wider hidden md:inline">
              Location:
            </span>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full sm:w-auto text-xs font-medium bg-[#F5ECE1] border border-[#E8DBC9] rounded px-3 py-2 text-[#181E19] focus:outline-none focus:border-[#1B5E20] cursor-pointer"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFFDFB] rounded-lg p-12 text-center border border-[#E8DBC9] max-w-md mx-auto space-y-4">
            <h3 className="font-serif font-bold text-lg text-[#1B5E20]">
              No properties match this filter
            </h3>
            <p className="text-xs text-[#4E5D50]">
              Try switching your location or purpose filter, or reach out directly on WhatsApp for off-market listings.
            </p>
            <div className="pt-2">
              <a
                href={waNotFoundUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#1B5E20] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#144718] transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current text-[#66BB6A]" />
                Ask Advisor on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-[#4E5D50]">Loading properties...</div>}>
      <PropertiesCatalogContent />
    </Suspense>
  );
}
