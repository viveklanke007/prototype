import React from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function AboutPage() {
  const waUrl = getWhatsAppLink(
    COMPANY_INFO.whatsappNumber,
    "Hi Talegaon Properties, I'd like to get in touch regarding properties in Talegaon."
  );

  return (
    <div className="bg-[#FAF5EF] min-h-screen py-16 sm:py-24 text-[#181E19]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="space-y-4 max-w-2xl">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#1B5E20] block">
            ABOUT US
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#1B5E20] leading-tight">
            Local knowledge. Personal service.
          </h1>
          <p className="text-sm sm:text-base text-[#4E5D50] leading-relaxed pt-2">
            Talegaon Properties helps families and individuals discover the right homes and properties across Talegaon Dabhade and nearby areas.
          </p>
        </div>

        {/* One Premium Property / Team Image */}
        <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-[#F5ECE1] border border-[#E8DBC9] shadow-card">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
            alt="Talegaon Properties"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 900px"
            className="object-cover"
          />
        </div>

        {/* 3 Simple Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          <div className="p-6 bg-[#FFFDFB] rounded-lg border border-[#E8DBC9] space-y-2 shadow-subtle">
            <h3 className="font-serif font-bold text-lg text-[#1B5E20]">
              Local Expertise
            </h3>
            <p className="text-xs sm:text-sm text-[#4E5D50] leading-relaxed">
              We understand the Talegaon property market.
            </p>
          </div>

          <div className="p-6 bg-[#FFFDFB] rounded-lg border border-[#E8DBC9] space-y-2 shadow-subtle">
            <h3 className="font-serif font-bold text-lg text-[#1B5E20]">
              Honest Guidance
            </h3>
            <p className="text-xs sm:text-sm text-[#4E5D50] leading-relaxed">
              Clear information and straightforward communication.
            </p>
          </div>

          <div className="p-6 bg-[#FFFDFB] rounded-lg border border-[#E8DBC9] space-y-2 shadow-subtle">
            <h3 className="font-serif font-bold text-lg text-[#1B5E20]">
              Personal Service
            </h3>
            <p className="text-xs sm:text-sm text-[#4E5D50] leading-relaxed">
              Support from property search to site visit.
            </p>
          </div>
        </div>

        {/* Simple Consultation Box */}
        <div className="p-8 bg-[#FFFDFB] rounded-lg border border-[#E8DBC9] shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif font-bold text-xl text-[#1B5E20]">
              Speak with a local advisor
            </h3>
            <p className="text-xs text-[#4E5D50] mt-0.5">
              Available daily from 9:30 AM to 7:30 PM for guidance.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#1B5E20] hover:bg-[#144718] text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 shadow-sm"
          >
            <MessageCircle className="w-4 h-4 fill-current text-[#A5D6A7]" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
}
