"use client";

import React, { useState } from "react";
import { MessageCircle, Check } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<"Buy" | "Rent" | "Sell">("Buy");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const waUrl = getWhatsAppLink(
    COMPANY_INFO.whatsappNumber,
    "Hi Talegaon Properties, I'm reaching out through your website regarding property assistance in Talegaon."
  );

  return (
    <div className="bg-[#FAF5EF] min-h-screen py-16 sm:py-24 text-[#181E19]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimal 2-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16 items-start">
          {/* Left Column (5 cols) */}
          <div className="md:col-span-5 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#1B5E20] block mb-2">
                CONTACT
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B5E20] leading-tight">
                Let&apos;s find the right property for you.
              </h1>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#181E19]">
              <div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#4E5D50] block mb-0.5">
                  Location
                </span>
                <p className="font-bold text-[#181E19]">{COMPANY_INFO.location}</p>
                <p className="text-xs text-[#4E5D50]">{COMPANY_INFO.address}</p>
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#4E5D50] block mb-0.5">
                  Phone
                </span>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, "")}`}
                  className="font-bold text-[#1B5E20] hover:underline block"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#4E5D50] block mb-0.5">
                  Email
                </span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-bold text-[#1B5E20] hover:underline block"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#4E5D50] block mb-0.5">
                  WhatsApp
                </span>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#1B5E20] font-bold hover:underline"
                >
                  <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
                  Chat with us directly
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Simple Enquiry Form (7 cols) */}
          <div className="md:col-span-7 bg-[#FFFDFB] p-7 sm:p-9 rounded-lg border border-[#E8DBC9] shadow-card">
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#E8F5E9] text-[#1B5E20] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1B5E20]">
                  Enquiry Sent
                </h3>
                <p className="text-xs text-[#4E5D50] max-w-sm mx-auto">
                  Thank you, <strong>{name}</strong>. Our property advisor will call you at <strong>{phone}</strong> regarding <strong>{interest}</strong> options.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="pt-2 text-xs text-[#1B5E20] underline font-semibold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#181E19] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 bg-[#F5ECE1]/60 border border-[#E8DBC9] rounded focus:outline-none focus:border-[#1B5E20]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181E19] mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98220 XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 bg-[#F5ECE1]/60 border border-[#E8DBC9] rounded focus:outline-none focus:border-[#1B5E20]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181E19] mb-1.5">
                    I&apos;m interested in
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["Buy", "Rent", "Sell"] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setInterest(item)}
                        className={`py-2 text-xs font-semibold uppercase tracking-wider rounded border transition-colors ${
                          interest === item
                            ? "bg-[#1B5E20] text-white border-[#1B5E20] shadow-sm"
                            : "bg-[#F5ECE1] text-[#4E5D50] border-[#E8DBC9] hover:bg-[#EBDDCB]"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#181E19] mb-1">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us what kind of property you're looking for..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 bg-[#F5ECE1]/60 border border-[#E8DBC9] rounded focus:outline-none focus:border-[#1B5E20]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#1B5E20] hover:bg-[#144718] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors shadow-sm"
                  >
                    Send Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
