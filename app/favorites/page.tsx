"use client";

import React from "react";
import Link from "next/link";
import { useFavorites } from "@/context/FavoritesContext";
import { PROPERTIES_DATA } from "@/data/properties";
import PropertyCard from "@/components/properties/PropertyCard";
import { Heart, MessageCircle, ArrowRight, Search, Sparkles } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  const savedProperties = PROPERTIES_DATA.filter((p) =>
    favorites.includes(p.id)
  );

  const handleShareShortlistWhatsApp = () => {
    if (savedProperties.length === 0) return;
    const propertyListText = savedProperties
      .map((p, i) => `${i + 1}. ${p.title} (${p.location} - ${p.priceFormatted})`)
      .join("\n");
    const waText = `Hi Talegaon Properties, I have shortlisted the following ${savedProperties.length} properties on your website and would like to arrange site visits:\n\n${propertyListText}\n\nPlease advise on visiting schedule.`;
    const url = getWhatsAppLink(COMPANY_INFO.whatsappNumber, waText);
    window.open(url, "_blank");
  };

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-gray-200 mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C09028] mb-1.5">
              <Heart className="w-3.5 h-3.5 fill-[#C09028]" />
              Your Personal Shortlist
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0E1E2E] tracking-tight">
              Saved Properties
            </h1>
            <p className="text-xs sm:text-sm text-[#535D70] mt-1">
              Properties you have saved for closer review or comparing before scheduling site visits.
            </p>
          </div>

          {savedProperties.length > 0 && (
            <button
              onClick={handleShareShortlistWhatsApp}
              className="inline-flex items-center gap-2 py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs sm:text-sm font-bold shadow-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              WhatsApp My Shortlist to Advisor ({savedProperties.length})
            </button>
          )}
        </div>

        {/* Grid or Empty */}
        {savedProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-12 sm:p-16 text-center border border-gray-200 shadow-sm max-w-xl mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-50 text-red-400 flex items-center justify-center mx-auto">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="font-serif font-bold text-2xl text-[#0E1E2E]">
              Your shortlist is currently empty
            </h3>
            <p className="text-xs sm:text-sm text-[#535D70] leading-relaxed">
              Click the heart icon on any property card to save it here for easy comparison or sharing with our advisors.
            </p>
            <div className="pt-4">
              <Link
                href="/properties"
                className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#0E1E2E] hover:bg-[#172E44] text-white text-xs font-bold shadow-sm transition-colors"
              >
                <Search className="w-4 h-4 text-[#C09028]" />
                Browse Verified Properties
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
