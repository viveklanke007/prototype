import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, TrendingUp } from "lucide-react";
import { AREAS_DATA } from "@/data/areas";

export default function AreaExplorer() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C09028] block mb-2">
            Local Micro-Markets
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#0E1E2E] tracking-tight">
            Explore Talegaon & Nearby Areas
          </h2>
          <p className="text-sm sm:text-base text-[#535D70] mt-2">
            Find the ideal locality matching your commute, investment goals, and family lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AREAS_DATA.map((area) => (
            <Link
              key={area.id}
              href={`/properties?location=${encodeURIComponent(area.name)}`}
              className="group relative rounded-2xl overflow-hidden bg-gray-900 border border-gray-200 aspect-[16/11] flex flex-col justify-end p-6 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Background Image with Zoom */}
              <Image
                src={area.image}
                alt={area.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

              {/* Card Content */}
              <div className="relative z-10 text-white">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#E9D8A6]">
                    <MapPin className="w-3.5 h-3.5 text-[#C09028]" />
                    {area.propertyCount} Verified Listings
                  </span>
                  <span className="text-[10px] bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-white font-medium flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    {area.growthRate}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-xl sm:text-2xl text-white mb-1 group-hover:text-[#E9D8A6] transition-colors">
                  {area.name}
                </h3>

                <p className="text-xs text-gray-300 line-clamp-1 mb-3">
                  {area.tagline}
                </p>

                <div className="pt-2 border-t border-white/20 flex items-center justify-between text-xs font-semibold text-[#E9D8A6]">
                  <span>Avg: {area.avgPriceSqFt}</span>
                  <span className="inline-flex items-center gap-1 text-white group-hover:text-[#C09028] transition-colors">
                    Explore Properties
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
