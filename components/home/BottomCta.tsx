import React from "react";
import Link from "next/link";
import { Search, MessageCircle, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function BottomCta() {
  const waUrl = getWhatsAppLink(
    COMPANY_INFO.whatsappNumber,
    "Hi Talegaon Properties, I'm looking for a property in Talegaon Dabhade. Can you help me?"
  );

  return (
    <section className="py-20 sm:py-28 bg-[#FAF9F5] border-t border-gray-200/80 text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-wider text-[#C09028] block mb-3">
          Start Your Property Journey
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0E1E2E] tracking-tight mb-4">
          Your next property could be closer than you think.
        </h2>
        <p className="text-sm sm:text-base text-[#535D70] max-w-xl mx-auto mb-8 leading-relaxed">
          Tell us what you&apos;re looking for and our dedicated local advisors will help you discover the ideal property without any brokerage stress.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/properties"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-8 rounded-xl bg-[#0E1E2E] hover:bg-[#172E44] text-white text-sm font-bold shadow-md transition-all"
          >
            <Search className="w-4 h-4 text-[#C09028]" />
            Find a Property
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-8 rounded-xl bg-[#25D366] hover:bg-[#20BA5A] text-white text-sm font-bold shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
