"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, MapPin, Home, IndianRupee, ShieldCheck, CheckCircle2, Award, Sparkles } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export default function HeroSection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"Buy" | "Rent" | "Commercial">("Buy");
  const [propertyType, setPropertyType] = useState("all");
  const [location, setLocation] = useState("all");
  const [budget, setBudget] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    
    if (activeTab === "Commercial") {
      params.set("propertyType", "Commercial");
    } else {
      params.set("purpose", activeTab);
      if (propertyType !== "all") params.set("propertyType", propertyType);
    }
    
    if (location !== "all") params.set("location", location);
    if (budget !== "all") params.set("priceRange", budget);

    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[640px] lg:min-h-[720px] flex items-center justify-center bg-[#0E1E2E] overflow-hidden pt-12 pb-20">
      {/* Background Image with Cinematic Editorial Dimming */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Modern Real Estate in Talegaon Dabhade"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E1E2E]/90 via-[#0E1E2E]/70 to-[#0E1E2E] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#E9D8A6] text-xs font-semibold tracking-wider uppercase mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#C09028]" />
          TALEGAON DABHADE • REAL ESTATE
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-5 max-w-4xl mx-auto">
          Find a place you&apos;ll be proud to call home.
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base lg:text-lg text-gray-200 font-normal max-w-2xl mx-auto mb-10 leading-relaxed">
          Discover verified homes, apartments, villas, and commercial properties across Talegaon Dabhade and nearby growth corridors.
        </p>

        {/* Search Panel Card */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-elevated border border-white/20 text-left max-w-4xl mx-auto">
          {/* Tabs: Buy | Rent | Commercial */}
          <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
            {(["Buy", "Rent", "Commercial"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  if (tab === "Commercial") setPropertyType("Commercial");
                  else if (propertyType === "Commercial") setPropertyType("all");
                }}
                className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                  activeTab === tab
                    ? "bg-[#0E1E2E] text-white shadow-sm"
                    : "text-[#535D70] hover:text-[#0E1E2E] hover:bg-gray-100"
                }`}
              >
                {tab === "Commercial" ? "Commercial Spaces" : tab}
              </button>
            ))}
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-end">
              {/* Field 1: Property Type */}
              <div>
                <label className="block text-[11px] uppercase font-bold tracking-wider text-[#535D70] mb-1.5">
                  I&apos;m looking for
                </label>
                <div className="relative">
                  <Home className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    disabled={activeTab === "Commercial"}
                    className="w-full pl-9 pr-3 py-2.5 text-xs font-medium text-gray-800 bg-[#FAF9F5] border border-gray-200 rounded-lg focus:outline-none focus:border-[#0E1E2E] appearance-none disabled:opacity-60 cursor-pointer"
                  >
                    <option value="all">All Property Types</option>
                    <option value="Apartment">Apartment / Flat</option>
                    <option value="Villa">Villa / Row House</option>
                    <option value="Plot">NA Residential Plot</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Commercial">Commercial Shop/Office</option>
                  </select>
                </div>
              </div>

              {/* Field 2: Location */}
              <div>
                <label className="block text-[11px] uppercase font-bold tracking-wider text-[#535D70] mb-1.5">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs font-medium text-gray-800 bg-[#FAF9F5] border border-gray-200 rounded-lg focus:outline-none focus:border-[#0E1E2E] appearance-none cursor-pointer"
                  >
                    <option value="all">All Talegaon & Surrounds</option>
                    <option value="Talegaon Dabhade">Talegaon Dabhade</option>
                    <option value="Somatane">Somatane Phata</option>
                    <option value="Vadgaon">Vadgaon Maval</option>
                    <option value="Dehu Road">Dehu Road</option>
                    <option value="Urse">Urse & MIDC</option>
                    <option value="Gahunje">Gahunje</option>
                  </select>
                </div>
              </div>

              {/* Field 3: Budget */}
              <div>
                <label className="block text-[11px] uppercase font-bold tracking-wider text-[#535D70] mb-1.5">
                  Budget
                </label>
                <div className="relative">
                  <IndianRupee className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs font-medium text-gray-800 bg-[#FAF9F5] border border-gray-200 rounded-lg focus:outline-none focus:border-[#0E1E2E] appearance-none cursor-pointer"
                  >
                    <option value="all">Any Budget</option>
                    <option value="under-30l">Under ₹30 Lakhs</option>
                    <option value="30l-60l">₹30L – ₹60 Lakhs</option>
                    <option value="60l-1cr">₹60L – ₹1 Crore</option>
                    <option value="above-1cr">₹1 Crore & Above</option>
                  </select>
                </div>
              </div>

              {/* Field 4: Search Button */}
              <div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-[#0E1E2E] hover:bg-[#172E44] text-white text-xs sm:text-sm font-bold rounded-lg shadow-sm flex items-center justify-center gap-2 transition-colors duration-200"
                >
                  <Search className="w-4 h-4 text-[#C09028]" />
                  Search Properties
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Micro-Trust bar below search */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-gray-300">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C09028]" />
            500+ Verified Properties
          </span>
          <span className="hidden sm:inline text-gray-600">•</span>
          <span className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C09028]" />
            12+ Years Local Expertise
          </span>
          <span className="hidden sm:inline text-gray-600">•</span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C09028]" />
            Personalized Site Visit Assistance
          </span>
        </div>
      </div>
    </section>
  );
}
