import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function Footer() {
  const waUrl = getWhatsAppLink(
    COMPANY_INFO.whatsappNumber,
    "Hi Talegaon Properties, I'd like to make an inquiry regarding real estate options in Talegaon."
  );

  return (
    <footer className="bg-[#F5ECE1] border-t border-[#E8DBC9] py-12 sm:py-16 text-[#181E19]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#E8DBC9]">
          {/* Brand */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-xl tracking-wider text-[#1B5E20]">TP</span>
              <span className="text-[#DFCCB2]">|</span>
              <span className="font-serif text-lg font-semibold text-[#181E19]">Talegaon Properties</span>
            </div>
            <p className="text-xs text-[#4E5D50] max-w-sm">
              {COMPANY_INFO.tagline}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs uppercase tracking-wider font-medium text-[#4E5D50]">
            <Link href="/properties" className="hover:text-[#1B5E20] transition-colors">
              Properties
            </Link>
            <Link href="/about" className="hover:text-[#1B5E20] transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-[#1B5E20] transition-colors">
              Contact
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1B5E20] transition-colors flex items-center gap-1 text-[#1B5E20] font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current text-[#25D366]" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#7A8A7C]">
          <p>{COMPANY_INFO.location}</p>
          <p>© 2026 Talegaon Properties. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
