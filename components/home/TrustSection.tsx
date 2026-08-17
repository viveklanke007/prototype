import React from "react";
import { Compass, ShieldCheck, Scale, Handshake, CheckCircle2 } from "lucide-react";

export default function TrustSection() {
  const features = [
    {
      icon: Compass,
      title: "Local Expertise",
      description: "Deep, multi-decade understanding of Talegaon Dabhade micro-locations, road developments, and emerging price corridors.",
    },
    {
      icon: ShieldCheck,
      title: "Verified Properties",
      description: "Every listing undergoes title verification, RERA check, builder track record review, and physical site validation.",
    },
    {
      icon: Scale,
      title: "Transparent Guidance",
      description: "Clear, factual advice without artificial urgency or aggressive sales tactics. We prioritize long-term client trust.",
    },
    {
      icon: Handshake,
      title: "End-to-End Assistance",
      description: "Full spectrum support from initial shortlisting and private site tours to bank loan sanction and registration.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C09028] block mb-2">
            Why Choose Talegaon Properties
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#0E1E2E] tracking-tight">
            Local knowledge. Personal service. Better decisions.
          </h2>
          <p className="text-sm sm:text-base text-[#535D70] mt-3 leading-relaxed">
            We are not an automated aggregator. We are dedicated local consultants who live and breathe Talegaon real estate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#FAF9F5] p-6 sm:p-7 rounded-2xl border border-gray-200/70 hover:border-[#0E1E2E]/20 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#0E1E2E] shadow-sm mb-5 group-hover:bg-[#0E1E2E] group-hover:text-[#E9D8A6] transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#0E1E2E] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#535D70] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
