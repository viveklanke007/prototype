import React from "react";
import Link from "next/link";
import { MessageSquareText, FileSearch, KeyRound, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: MessageSquareText,
      title: "Tell us what you're looking for",
      description: "Share your target location, budget preferences, BHK configuration, and move-in timeline.",
    },
    {
      num: "02",
      icon: FileSearch,
      title: "Explore suitable properties",
      description: "We carefully shortlist verified options matching your criteria with complete price and documentation transparency.",
    },
    {
      num: "03",
      icon: KeyRound,
      title: "Visit & decide",
      description: "Experience hassle-free physical site visits with our advisor, evaluate builder credentials, and secure the best deal.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#F4F3ED]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C09028] block mb-2">
            Frictionless Process
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#0E1E2E] tracking-tight">
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-[#535D70] mt-2">
            Finding the right property in Talegaon is straightforward and transparent in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-white p-8 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Step Number */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-4xl font-bold text-[#0E1E2E]/20">
                      {step.num}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-[#FAF9F5] border border-gray-200 flex items-center justify-center text-[#0E1E2E]">
                      <Icon className="w-6 h-6 text-[#C09028]" />
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-[#0E1E2E] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#535D70] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-[#7E8B9F]">
                  <span>Step {idx + 1} of 3</span>
                  <span className="text-[#C09028] font-bold">●</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 py-3 px-6 rounded-xl bg-[#0E1E2E] hover:bg-[#172E44] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
          >
            Start Your Property Search
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
