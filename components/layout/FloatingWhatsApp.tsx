"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function FloatingWhatsApp() {
  const waUrl = getWhatsAppLink(
    COMPANY_INFO.whatsappNumber,
    "Hi Talegaon Properties, I'm looking for a property in Talegaon Dabhade. Can you assist me?"
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-5 h-5 fill-white" />
      <span className="text-xs font-semibold tracking-wide hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
