"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PlusCircle, CheckCircle2, User, Phone, Home, MapPin, IndianRupee, MessageSquare, ArrowRight, Send } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function SellCtaBanner() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [propertyType, setPropertyType] = useState("2 BHK Apartment");
  const [location, setLocation] = useState("Talegaon Dabhade");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleDirectWhatsApp = () => {
    const text = `Hi Talegaon Properties, I would like to list my property for sale/rent:\n• Name: ${name || "Property Owner"}\n• Phone: ${phone || "Provided"}\n• Property Type: ${propertyType}\n• Location: ${location}\n• Expected Price: ${expectedPrice || "Negotiable"}\n• Note: ${message || "Please call for details"}`;
    const url = getWhatsAppLink(COMPANY_INFO.whatsappNumber, text);
    window.open(url, "_blank");
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0E1E2E] text-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-[#C09028]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E9D8A6] text-xs font-semibold tracking-wider uppercase">
              <PlusCircle className="w-3.5 h-3.5 text-[#C09028]" />
              For Owners & Developers
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Thinking about selling your property?
            </h2>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Get your property in front of serious, pre-screened buyers with grassroots local marketing, fair market valuation, and end-to-end legal support.
            </p>

            <div className="space-y-3 pt-2">
              {[
                "Complimentary property valuation & pricing insights",
                "High-intent buyer network across Pune, PCMC & Mumbai",
                "Transparent commission with zero hidden charges",
                "Full assistance with sale deeds, NOCs & documentation"
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 text-xs sm:text-sm text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-[#C09028] shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#E9D8A6] hover:text-white transition-colors"
              >
                Learn more about our seller advisory services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column Form Card (7 cols) */}
          <div className="lg:col-span-7 bg-white text-[#181D27] p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/20">
            <div className="mb-6 pb-4 border-b border-gray-100">
              <h3 className="font-serif font-bold text-xl text-[#0E1E2E]">
                List Your Property for Free
              </h3>
              <p className="text-xs text-[#535D70] mt-1">
                Fill this simple form and our senior property specialist will get in touch within 2 hours.
              </p>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-4 animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-xl text-[#0E1E2E]">Property Submission Received!</h4>
                <p className="text-xs sm:text-sm text-[#535D70] max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>. We have registered your property listing in <strong>{location}</strong>. Our team will contact you at <strong>{phone}</strong> to verify the details.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    onClick={handleDirectWhatsApp}
                    className="py-2.5 px-5 rounded-lg bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Send className="w-4 h-4 fill-white" />
                    Send Photos & Details on WhatsApp
                  </button>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="py-2.5 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold"
                  >
                    Submit Another Listing
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anand Kulkarni"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-xs pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98220 XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full text-xs pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Property Type
                    </label>
                    <div className="relative">
                      <Home className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full text-xs pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E] bg-white"
                      >
                        <option value="1 BHK Apartment">1 BHK Apartment</option>
                        <option value="2 BHK Apartment">2 BHK Apartment</option>
                        <option value="3 BHK Apartment">3 BHK Apartment</option>
                        <option value="Independent Villa">Independent Villa</option>
                        <option value="Residential NA Plot">Residential NA Plot</option>
                        <option value="Commercial Shop / Office">Commercial Shop / Office</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Location / Area
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full text-xs pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E] bg-white"
                      >
                        <option value="Talegaon Dabhade">Talegaon Dabhade</option>
                        <option value="Somatane">Somatane Phata</option>
                        <option value="Vadgaon">Vadgaon Maval</option>
                        <option value="Dehu Road">Dehu Road</option>
                        <option value="Urse">Urse</option>
                        <option value="Gahunje">Gahunje</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Expected Price
                    </label>
                    <div className="relative">
                      <IndianRupee className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="e.g. ₹55 Lakhs"
                        value={expectedPrice}
                        onChange={(e) => setExpectedPrice(e.target.value)}
                        className="w-full text-xs pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Property Address / Additional Details (Optional)
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                    <textarea
                      rows={2}
                      placeholder="e.g. Society name, carpet area, floor number, ready to move or resale..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full text-xs pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#0E1E2E]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-4 bg-[#0E1E2E] hover:bg-[#172E44] text-white text-xs font-bold rounded-lg shadow-sm transition-colors"
                  >
                    Submit Property Listing
                  </button>
                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="py-3 px-4 bg-[#25D366] hover:bg-[#20BA5A] text-white text-xs font-bold rounded-lg shadow-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4 fill-white" />
                    List via WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
