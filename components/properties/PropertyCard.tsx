import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  // Format specification text
  const specText =
    property.propertyType === "Plot"
      ? `${property.areaSqFt} sq.ft. · Sanctioned NA Plot`
      : property.propertyType === "Commercial"
      ? `${property.areaSqFt} sq.ft. · Commercial Frontage`
      : `${property.bedrooms} Beds · ${property.bathrooms} Baths · ${property.areaSqFt} sq.ft.`;

  return (
    <div className="group bg-[#FFFDFB] rounded-lg overflow-hidden border border-[#E8DBC9] hover:border-[#66BB6A]/70 hover:shadow-card transition-all duration-300 flex flex-col h-full">
      {/* Large Image Container */}
      <Link href={`/properties/${property.id}`} className="relative aspect-[16/11] w-full overflow-hidden bg-[#F5ECE1] block">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          priority={false}
        />
        {property.purpose === "Rent" && (
          <span className="absolute top-3 left-3 bg-[#1B5E20]/90 backdrop-blur-sm text-[#E8F5E9] text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded">
            For Rent
          </span>
        )}
      </Link>

      {/* Card Info */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Location */}
          <span className="text-[11px] font-semibold text-[#1B5E20] uppercase tracking-wider block mb-1">
            {property.location}
          </span>

          {/* Title */}
          <h3 className="font-serif font-bold text-lg text-[#181E19] group-hover:text-[#1B5E20] transition-colors leading-snug mb-2">
            <Link href={`/properties/${property.id}`}>
              {property.title}
            </Link>
          </h3>

          {/* Price */}
          <div className="font-bold text-lg text-[#1B5E20] mb-2.5">
            {property.priceFormatted}
          </div>

          {/* Specs Row */}
          <p className="text-xs text-[#4E5D50] mb-5 font-normal">
            {specText}
          </p>
        </div>

        {/* Small View Property Button */}
        <div className="pt-3 border-t border-[#E8DBC9]">
          <Link
            href={`/properties/${property.id}`}
            className="inline-flex items-center justify-center w-full py-2 px-3 rounded text-xs font-semibold uppercase tracking-wider text-[#1B5E20] bg-[#F5ECE1] hover:bg-[#1B5E20] hover:text-white transition-colors duration-200 border border-[#E8DBC9]"
          >
            View Property
          </Link>
        </div>
      </div>
    </div>
  );
}
