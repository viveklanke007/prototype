import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PROPERTIES_DATA } from "@/data/properties";
import PropertyCard from "@/components/properties/PropertyCard";

export default function FeaturedProperties() {
  const featured = PROPERTIES_DATA.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="py-16 sm:py-24 bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C09028] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Curated Opportunities
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#0E1E2E] tracking-tight">
              Featured Properties
            </h2>
            <p className="text-sm sm:text-base text-[#535D70] mt-2 max-w-xl">
              Handpicked properties with verified legal titles, prime locations, and competitive pricing.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0E1E2E] hover:text-[#C09028] transition-colors group"
          >
            View All Properties
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 4-Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Bottom CTA on mobile */}
        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/properties"
            className="inline-flex items-center justify-center gap-2 w-full py-3 px-6 rounded-xl bg-[#0E1E2E] text-white text-xs font-bold shadow-sm"
          >
            Explore All 8+ Properties
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
