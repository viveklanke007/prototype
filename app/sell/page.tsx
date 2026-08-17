"use client";

import React, { useState } from "react";
import { 
  Building, 
  CheckCircle2, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  Camera, 
  FileText, 
  Send, 
  MessageCircle,
  Phone,
  Sparkles,
  Award
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function SellPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [propertyType, setPropertyType] = useState("2 BHK Apartment");
  const [location, setLocation] = useState("Talegaon Dabhade");
  const [purpose, setPurpose] = useState<"Sell" | "Rent Out">("Sell");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [carpetArea, setCarpetArea] = useState("");
  const [possession, setPossession] = useState("Ready to Move");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppListing = () => {
    const text = `Hi Talegaon Properties, I would like to list my property for ${purpose}:\n• Name: ${name || "Property Owner"}\n• Phone: ${phone || "Provided"}\n• Type: ${propertyType}\n• Location: ${location}\n• Carpet Area: ${carpetArea || "N/A"}\n• Price/Rent: ${expectedPrice || "Negotiable"}\n• Possession: ${possession}`;
    const url = getWhatsAppLink(COMPANY_INFO.whatsappNumber, text);
    window.open(url, "_blank");
  };

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C09028] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Seller & Landowner Advisory
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#0E1E2E] tracking-tight">
            List Your Property in Talegaon
          </h1>
          <p className="text-sm sm:text-base text-[#535D70] mt-3 leading-relaxed">
            Get your home, plot, or commercial space in front of qualified buyers across Pune, PCMC, and Mumbai with transparent local guidance.
          </p>
        </div>

        {/* 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Column: Why list with us (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-7 rounded-2xl border border-gray-200 shadow-sm space-y-6">
              <h3 className="font-serif font-bold text-xl text-[#0E1E2E]">
                Why Property Owners Choose Us
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF9F5] border border-gray-200 flex items-center justify-center text-[#0E1E2E] shrink-0">
                    <TrendingUp className="w-4 h-4 text-[#C09028]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#0E1E2E]">Free Realistic Valuation</h4>
                    <p className="text-xs text-[#535D70] mt-0.5 leading-relaxed">
                      We benchmark current registration trends and recent transactions in your specific neighborhood.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF9F5] border border-gray-200 flex items-center justify-center text-[#0E1E2E] shrink-0">
                    <Users className="w-4 h-4 text-[#C09028]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#0E1E2E]">Pre-screened Serious Buyers</h4>
                    <p className="text-xs text-[#535D70] mt-0.5 leading-relaxed">
                      Zero window-shoppers. We verify buyer budgets and loan pre-approvals before scheduling physical site visits.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF9F5] border border-gray-200 flex items-center justify-center text-[#0E1E2E] shrink-0">
                    <Camera className="w-4 h-4 text-[#C09028]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#0E1E2E]">Professional Presentation</h4>
                    <p className="text-xs text-[#535D70] mt-0.5 leading-relaxed">
                      High-resolution photos, highlighted amenities, and clear specification sheets that attract serious inquiries.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#FAF9F5] border border-gray-200 flex items-center justify-center text-[#0E1E2E] shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#C09028]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#0E1E2E]">Documentation & Legal Ease</h4>
                    <p className="text-xs text-[#535D70] mt-0.5 leading-relaxed">
                      Full support with Sale Agreement, Title Search report, Sub-Registrar token booking, and TDS clearances.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Quick WhatsApp Box */}
            <div className="bg-[#0E1E2E] text-white p-6 rounded-2xl space-y-4">
              <span className="text-[#C09028] text-xs font-bold uppercase tracking-wider block">
                Prefer Instant Chat?
              </span>
              <h4 className="font-serif font-bold text-lg text-white">
                Share photos & details directly on WhatsApp
              </h4>
              <p className="text-xs text-gray-300">
                You can send property photos, layout plans, and asking price directly to our listing coordinator.
              </p>
              <button
                onClick={handleWhatsAppListing}
                className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                List on WhatsApp ({COMPANY_INFO.whatsappDisplay})
              </button>
            </div>
          </div>

          {/* Right Column: Listing Form (7 cols) */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-10 rounded-2xl border border-gray-200 shadow-card">
            <div className="mb-6 pb-4 border-b border-gray-100">
              <h3 className="font-serif font-bold text-2xl text-[#0E1E2E]">
                Property Submission Form
              </h3>
              <p className="text-xs text-[#535D70] mt-1">
                Provide basic details below. Our local listing advisor will review and contact you.
              </p>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-4 animate-in fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-serif font-bold text-2xl text-[#0E1E2E]">
                  Thank You, {name}!
                </h4>
                <p className="text-xs sm:text-sm text-[#535D70] max-w-md mx-auto leading-relaxed">
                  Your property in <strong>{location}</strong> has been registered with our team. We will call you at <strong>{phone}</strong> to coordinate a quick verification visit and professional photoshoot.
                </p>
                <div className="pt-6 flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    onClick={handleWhatsAppListing}
                    className="py-3 px-6 bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Send className="w-4 h-4 fill-white" />
                    Send Photos on WhatsApp Now
                  </button>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="py-3 px-5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold rounded-xl"
                  >
                    Submit Another Property
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Purpose toggle */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#535D70] mb-2">
                    I want to
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPurpose("Sell")}
                      className={`py-2.5 text-xs font-bold rounded-lg border transition-all ${
                        purpose === "Sell"
                          ? "bg-[#0E1E2E] text-white border-[#0E1E2E]"
                          : "bg-[#FAF9F5] text-gray-700 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      Sell My Property
                    </button>
                    <button
                      type="button"
                      onClick={() => setPurpose("Rent Out")}
                      className={`py-2.5 text-xs font-bold rounded-lg border transition-all ${
                        purpose === "Rent Out"
                          ? "bg-[#0E1E2E] text-white border-[#0E1E2E]"
                          : "bg-[#FAF9F5] text-gray-700 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      Rent Out / Lease
                    </button>
                  </div>
                </div>

                {/* Name, Phone, Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">
                      Owner / Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dnyaneshwar Patil"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98220 XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                  />
                </div>

                {/* Property Type & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">
                      Property Category
                    </label>
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E] bg-white"
                    >
                      <option value="1 BHK Apartment">1 BHK Apartment</option>
                      <option value="2 BHK Apartment">2 BHK Apartment</option>
                      <option value="3 BHK Apartment">3 BHK Apartment</option>
                      <option value="Independent Villa / Row House">Independent Villa / Row House</option>
                      <option value="Sanctioned NA Plot">Sanctioned NA Plot</option>
                      <option value="Commercial Shop / Showroom">Commercial Shop / Showroom</option>
                      <option value="Commercial Office Space">Commercial Office Space</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">
                      Micro-Location in Talegaon
                    </label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E] bg-white"
                    >
                      <option value="Talegaon Dabhade Town">Talegaon Dabhade Town</option>
                      <option value="Talegaon Railway Station Vicinity">Talegaon Railway Station Vicinity</option>
                      <option value="Somatane Phata">Somatane Phata</option>
                      <option value="Vadgaon Maval">Vadgaon Maval</option>
                      <option value="Talegaon MIDC Corridor">Talegaon MIDC Corridor</option>
                      <option value="Urse Expressway Belt">Urse Expressway Belt</option>
                      <option value="Gahunje Stadium Corridor">Gahunje Stadium Corridor</option>
                      <option value="Dehu Road">Dehu Road</option>
                    </select>
                  </div>
                </div>

                {/* Carpet Area, Expected Price, Possession */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">
                      Carpet Area (sq.ft.)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 980 sq.ft."
                      value={carpetArea}
                      onChange={(e) => setCarpetArea(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">
                      Expected {purpose === "Sell" ? "Price" : "Rent"}
                    </label>
                    <input
                      type="text"
                      placeholder={purpose === "Sell" ? "e.g. ₹52 Lakhs" : "e.g. ₹15,000/mo"}
                      value={expectedPrice}
                      onChange={(e) => setExpectedPrice(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-800 mb-1">
                      Possession Status
                    </label>
                    <select
                      value={possession}
                      onChange={(e) => setPossession(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E] bg-white"
                    >
                      <option value="Ready to Move">Ready to Move</option>
                      <option value="Under Construction">Under Construction</option>
                      <option value="Immediate">Immediate</option>
                    </select>
                  </div>
                </div>

                {/* Additional Description */}
                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">
                    Project / Society Name & Features (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Floor number, parking availability, balcony views, society amenities..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                  />
                </div>

                <div className="pt-3 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3.5 px-6 bg-[#0E1E2E] hover:bg-[#172E44] text-white text-xs font-bold rounded-xl shadow-md transition-colors"
                  >
                    Submit Listing for Free
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppListing}
                    className="py-3.5 px-6 bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    Submit via WhatsApp
                  </button>
                </div>

                <p className="text-[10px] text-gray-500 text-center pt-2">
                  🛡️ By submitting, you authorize Talegaon Properties to contact you regarding valuation and buyer matching. No upfront listing fees.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
