import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { PROPERTIES_DATA } from "@/data/properties";
import PropertyCard from "@/components/properties/PropertyCard";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function HomePage() {
  const featured = PROPERTIES_DATA.filter((p) => p.featured).slice(0, 3);
  const waUrl = getWhatsAppLink(
    COMPANY_INFO.whatsappNumber,
    "Hi Talegaon Properties, I'm looking for a property in Talegaon Dabhade. Can you help me?"
  );

  return (
    <div className="bg-[#FAF5EF] text-[#181E19]">
      {/* Hero Section */}
      <section className="relative min-h-[580px] sm:min-h-[660px] flex items-center bg-[#0F3812] text-white overflow-hidden">
        {/* Full-width Real Estate Image Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
            alt="Real Estate in Talegaon Dabhade"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F3812]/90 via-[#1B5E20]/75 to-[#1B5E20]/55 pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            {/* Small text eyebrow */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1B5E20]/60 border border-[#A5D6A7]/40 text-xs uppercase tracking-widest font-semibold text-[#E8F5E9] mb-5 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#66BB6A]" />
              REAL ESTATE • TALEGAON DABHADE
            </span>

            {/* Main heading */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] mb-6 text-white">
              Find a place you&apos;ll be proud to call home.
            </h1>

            {/* Short description */}
            <p className="text-sm sm:text-base text-[#E8F5E9]/90 font-normal leading-relaxed mb-8 max-w-lg">
              Thoughtfully selected homes and properties across Talegaon Dabhade and surrounding areas.
            </p>

            {/* Clean Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/properties"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-[#FAF5EF] hover:bg-white text-[#1B5E20] text-xs font-bold uppercase tracking-wider transition-colors duration-200 shadow-sm"
              >
                Explore Properties
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#1B5E20]/70 hover:bg-[#1B5E20] text-white text-xs font-bold uppercase tracking-wider transition-colors duration-200 border border-[#A5D6A7]/40 backdrop-blur-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current text-[#66BB6A]" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 sm:py-28 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#1B5E20]">
              Featured Properties
            </h2>
            <p className="text-xs sm:text-sm text-[#4E5D50] mt-1">
              A selection of properties worth discovering.
            </p>
          </div>

          <Link
            href="/properties"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B5E20] hover:text-[#66BB6A] transition-colors group"
          >
            View All Properties
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-[#66BB6A]" />
          </Link>
        </div>

        {/* 3-Column Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Bottom Link for Mobile */}
        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1B5E20] hover:text-[#66BB6A]"
          >
            View All Properties →
          </Link>
        </div>
      </section>

      {/* Minimal Values / Local Knowledge Section */}
      <section className="py-20 bg-[#F5ECE1]/60 border-t border-[#E8DBC9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#1B5E20]">
                ABOUT TALEGAON PROPERTIES
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#181E19] leading-snug">
                Local knowledge. Personal service.
              </h2>
              <p className="text-xs sm:text-sm text-[#4E5D50] leading-relaxed max-w-lg">
                Talegaon Properties helps families and individuals discover the right homes and properties across Talegaon Dabhade and nearby areas with honest guidance and verified paperwork.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1B5E20] hover:text-[#66BB6A] transition-colors"
                >
                  Learn more about us →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 bg-[#FFFDFB] rounded-lg border border-[#E8DBC9] space-y-2 shadow-subtle">
                <h3 className="font-serif font-bold text-base text-[#1B5E20]">Local Expertise</h3>
                <p className="text-xs text-[#4E5D50] leading-relaxed">
                  We understand the Talegaon property market.
                </p>
              </div>
              <div className="p-6 bg-[#FFFDFB] rounded-lg border border-[#E8DBC9] space-y-2 shadow-subtle">
                <h3 className="font-serif font-bold text-base text-[#1B5E20]">Honest Guidance</h3>
                <p className="text-xs text-[#4E5D50] leading-relaxed">
                  Clear information and straightforward communication.
                </p>
              </div>
              <div className="p-6 bg-[#FFFDFB] rounded-lg border border-[#E8DBC9] space-y-2 shadow-subtle">
                <h3 className="font-serif font-bold text-base text-[#1B5E20]">Personal Service</h3>
                <p className="text-xs text-[#4E5D50] leading-relaxed">
                  Support from property search to site visit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Bottom CTA */}
      <section className="py-20 sm:py-24 bg-[#F5ECE1] border-t border-[#E8DBC9] text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1B5E20] mb-3">
            Looking for a property in Talegaon?
          </h2>
          <p className="text-xs sm:text-sm text-[#4E5D50] mb-8 max-w-md mx-auto">
            Tell us what you&apos;re looking for and we&apos;ll help you shortlist suitable properties.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#1B5E20] hover:bg-[#144718] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
            >
              Explore Properties
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#FFFDFB] hover:bg-white text-[#1B5E20] text-xs font-semibold uppercase tracking-wider transition-colors border border-[#E8DBC9]"
            >
              <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
