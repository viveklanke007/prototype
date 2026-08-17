"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { PROPERTIES_DATA } from "@/data/properties";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";
import { MessageCircle, Phone, ArrowLeft, Check, ChevronLeft, ChevronRight } from "lucide-react";

export default function PropertyDetailPage() {
  const params = useParams();
  const propertyId = params?.id as string;

  const property = PROPERTIES_DATA.find(
    (p) => p.id === propertyId || p.slug === propertyId
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquirySent, setInquirySent] = useState(false);

  if (!property) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-[#FAF5EF] text-[#181E19]">
        <h2 className="font-serif font-bold text-2xl text-[#1B5E20] mb-2">Property Not Found</h2>
        <p className="text-xs text-[#4E5D50] mb-6">The requested property is no longer available.</p>
        <Link
          href="/properties"
          className="px-5 py-2.5 bg-[#1B5E20] text-white text-xs font-semibold uppercase tracking-wider rounded"
        >
          Back to Properties
        </Link>
      </div>
    );
  }

  // Format info row
  const infoRowText =
    property.propertyType === "Plot"
      ? `${property.areaSqFt} sq.ft. · Sanctioned NA Plot · Clear Title`
      : property.propertyType === "Commercial"
      ? `${property.areaSqFt} sq.ft. · 2 Bathrooms · Front Parking`
      : `${property.bedrooms} Beds · ${property.bathrooms} Baths · ${property.areaSqFt} sq.ft. · ${property.parking}`;

  const waMessage = `Hi Talegaon Properties, I am interested in "${property.title}" in ${property.location} (${property.priceFormatted}). Please share more details and arrange a visit.`;
  const waUrl = getWhatsAppLink(COMPANY_INFO.whatsappNumber, waMessage);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  return (
    <div className="bg-[#FAF5EF] min-h-screen py-10 sm:py-16 text-[#181E19]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-6">
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#4E5D50] hover:text-[#1B5E20] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Properties
          </Link>
        </div>

        {/* Large Image Gallery at the Top */}
        <div className="space-y-3 mb-10">
          <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#F5ECE1] border border-[#E8DBC9] shadow-card">
            <Image
              src={property.images[activeImageIndex] || property.images[0]}
              alt={`${property.title} - Photo ${activeImageIndex + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover transition-all duration-300"
            />

            {property.images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setActiveImageIndex(
                      (prev) => (prev - 1 + property.images.length) % property.images.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setActiveImageIndex((prev) => (prev + 1) % property.images.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {property.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {property.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-14 rounded overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === idx
                      ? "border-[#1B5E20] opacity-100 ring-1 ring-[#1B5E20]"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`Thumb ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Property Information */}
        <div className="space-y-6 pb-10 border-b border-[#E8DBC9]">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-[#1B5E20] block mb-1">
              {property.location}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B5E20] leading-tight">
              {property.title}
            </h1>
            <div className="font-serif font-bold text-2xl text-[#181E19] mt-2">
              {property.priceFormatted}
            </div>
          </div>

          {/* Simple Information Row */}
          <div className="py-3 px-4 rounded bg-[#F5ECE1] border border-[#E8DBC9] text-xs sm:text-sm font-semibold text-[#1B5E20]">
            {infoRowText}
          </div>

          {/* Short Description */}
          <p className="text-sm sm:text-base text-[#4E5D50] leading-relaxed">
            {property.description}
          </p>

          {/* Highlights */}
          <div>
            <h3 className="font-serif font-bold text-lg text-[#1B5E20] mb-3">
              Highlights
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#181E19]">
              {property.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#66BB6A]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Simple Contact Box */}
        <div className="mt-10 bg-[#FFFDFB] p-6 sm:p-8 rounded-lg border border-[#E8DBC9] shadow-card">
          <div className="max-w-xl">
            <h3 className="font-serif font-bold text-xl text-[#1B5E20]">
              Interested in this property?
            </h3>
            <p className="text-xs sm:text-sm text-[#4E5D50] mt-1 mb-6">
              Talk to our property advisor for questions, title documents, or scheduling a visit.
            </p>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                WhatsApp
              </a>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#1B5E20] hover:bg-[#144718] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                <Phone className="w-3.5 h-3.5 text-[#A5D6A7]" />
                Call {COMPANY_INFO.phoneDisplay}
              </a>
            </div>

            {/* Quick Callback Form */}
            {inquirySent ? (
              <div className="p-4 bg-[#E8F5E9] rounded border border-[#A5D6A7] text-xs text-[#1B5E20] flex items-center gap-2 font-medium">
                <Check className="w-4 h-4 text-[#1B5E20]" />
                Thank you. Our advisor will call you shortly on <strong>{inquiryPhone}</strong>.
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3 pt-4 border-t border-[#E8DBC9]">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#4E5D50] block">
                  Or request a callback:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="text-xs px-3 py-2 bg-[#F5ECE1] border border-[#E8DBC9] rounded focus:outline-none focus:border-[#1B5E20]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="text-xs px-3 py-2 bg-[#F5ECE1] border border-[#E8DBC9] rounded focus:outline-none focus:border-[#1B5E20]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#F5ECE1] hover:bg-[#1B5E20] hover:text-white text-[#1B5E20] text-xs font-semibold uppercase tracking-wider rounded transition-colors border border-[#E8DBC9]"
                >
                  Request Callback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
