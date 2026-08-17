"use client";

import React, { useState } from "react";
import { X, Calendar, Clock, CheckCircle2, User, Phone, MessageSquare, MapPin, Send } from "lucide-react";
import { Property } from "@/data/properties";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

interface ScheduleVisitModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export default function ScheduleVisitModal({ property, isOpen, onClose }: ScheduleVisitModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("Morning (10:00 AM – 1:00 PM)");
  const [visitType, setVisitType] = useState<"In-Person" | "Video Walkthrough">("In-Person");
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleWhatsAppInstant = () => {
    const waText = `Hi Talegaon Properties, I would like to schedule a ${visitType} visit for "${property.title}" in ${property.location}.\n\nMy Details:\n• Name: ${name || "Client"}\n• Phone: ${phone || "Provided"}\n• Preferred Date: ${date || "This Weekend"}\n• Preferred Time: ${timeSlot}`;
    const url = getWhatsAppLink(COMPANY_INFO.whatsappNumber, waText);
    window.open(url, "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#0E1E2E] text-white p-5 flex items-center justify-between">
          <div>
            <span className="text-[#C09028] text-[11px] font-bold uppercase tracking-wider block mb-0.5">
              Site Inspection & Consultation
            </span>
            <h3 className="font-serif text-lg font-bold text-white">
              Schedule Property Visit
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Property Snippet */}
          <div className="bg-[#FAF9F5] p-3 rounded-xl border border-gray-200/80 mb-5 flex items-center justify-between">
            <div>
              <h4 className="font-serif font-bold text-sm text-[#0E1E2E]">{property.title}</h4>
              <p className="text-xs text-[#535D70] flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#C09028]" />
                {property.location} • {property.priceFormatted}
              </p>
            </div>
            <span className="text-xs font-semibold text-[#0E1E2E] bg-white px-2.5 py-1 rounded-md border border-gray-200">
              {property.bedrooms > 0 ? `${property.bedrooms} BHK` : property.propertyType}
            </span>
          </div>

          {isSubmitted ? (
            <div className="py-6 text-center space-y-3 animate-in fade-in duration-300">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-lg text-[#0E1E2E]">Visit Request Received!</h4>
              <p className="text-xs text-[#535D70] max-w-sm mx-auto leading-relaxed">
                Thank you, <strong>{name}</strong>. Our local property advisor will call you at <strong>{phone}</strong> to confirm your slot for {date || "the requested date"}.
              </p>
              <div className="pt-4 flex flex-col gap-2">
                <button
                  onClick={handleWhatsAppInstant}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <Send className="w-4 h-4 fill-white" />
                  Send Instant Confirmation on WhatsApp
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-2 px-4 text-xs font-medium text-gray-600 hover:text-gray-900"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Visit Type Toggle */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#535D70] mb-1.5">
                  Visit Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setVisitType("In-Person")}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      visitType === "In-Person"
                        ? "bg-[#0E1E2E] text-white border-[#0E1E2E]"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    🏢 Physical Site Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisitType("Video Walkthrough")}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      visitType === "Video Walkthrough"
                        ? "bg-[#0E1E2E] text-white border-[#0E1E2E]"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    📹 Video Walkthrough
                  </button>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#181D27] mb-1">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kadam"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181D27] mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                    />
                  </div>
                </div>
              </div>

              {/* Preferred Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#181D27] mb-1">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full text-xs pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E] bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181D27] mb-1">
                    Preferred Time
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full text-xs pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E] bg-white"
                    >
                      <option value="Morning (10:00 AM – 1:00 PM)">Morning (10 AM – 1 PM)</option>
                      <option value="Afternoon (1:00 PM – 4:00 PM)">Afternoon (1 PM – 4 PM)</option>
                      <option value="Evening (4:00 PM – 7:00 PM)">Evening (4 PM – 7 PM)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Special Note */}
              <div>
                <label className="block text-xs font-semibold text-[#181D27] mb-1">
                  Specific Questions / Notes (Optional)
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <textarea
                    rows={2}
                    placeholder="e.g. Inquiring about home loan assistance / parking details..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-lg bg-[#0E1E2E] hover:bg-[#172E44] text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  Confirm Visit Request
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppInstant}
                  className="py-2.5 px-4 rounded-lg bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 fill-white" />
                  Book on WhatsApp
                </button>
              </div>

              <p className="text-[10px] text-center text-gray-500 pt-1">
                🔒 Zero spam guarantee. Your contact is shared only with our assigned local advisor.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
