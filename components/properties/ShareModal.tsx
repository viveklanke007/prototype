"use client";

import React, { useState } from "react";
import { X, Copy, Check, MessageCircle, Mail, Share2 } from "lucide-react";
import { Property } from "@/data/properties";
import { getWhatsAppLink } from "@/lib/utils";

interface ShareModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ property, isOpen, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== "undefined" ? window.location.href : `https://talegaonproperties.in/properties/${property.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Take a look at "${property.title}" in ${property.location} (${property.priceFormatted}) on Talegaon Properties: ${currentUrl}`
  )}`;

  const mailtoUrl = `mailto:?subject=${encodeURIComponent(
    `Property Recommendation: ${property.title} in Talegaon Dabhade`
  )}&body=${encodeURIComponent(
    `Hi,\n\nI found this property on Talegaon Properties and thought you might like it:\n\n${property.title}\nPrice: ${property.priceFormatted}\nLocation: ${property.location}\n\nView details here: ${currentUrl}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 z-10 animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-4">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#C09028]" />
            <h3 className="font-serif font-bold text-base text-[#0E1E2E]">Share Property</h3>
          </div>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-900 rounded-md">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-xs text-[#535D70]">
            Share <strong>{property.title}</strong> with family, friends, or your property advisor:
          </p>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={waShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-[#20BA5A] transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              WhatsApp
            </a>
            <a
              href={mailtoUrl}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0E1E2E] text-white text-xs font-semibold hover:bg-[#172E44] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email Link
            </a>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-gray-500 mb-1">
              Direct Web Link
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={currentUrl}
                className="flex-1 text-xs bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-600 truncate focus:outline-none"
              />
              <button
                onClick={handleCopy}
                className="py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold rounded-lg flex items-center gap-1 shrink-0 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
