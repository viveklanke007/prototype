import React from "react";
import Image from "next/image";
import { Star, Quote, CheckCircle2, Award } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/testimonials";

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C09028] mb-2">
            <Award className="w-4 h-4" />
            Verified Client Reviews
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#0E1E2E] tracking-tight">
            Trusted by 1,400+ Families in Talegaon
          </h2>
          <p className="text-sm sm:text-base text-[#535D70] mt-2">
            Read what real buyers, sellers, and investors have to say about working with Talegaon Properties.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="bg-[#FAF9F5] p-7 rounded-2xl border border-gray-200/80 shadow-sm flex flex-col justify-between relative group hover:border-[#0E1E2E]/20 transition-all"
            >
              <div>
                {/* 5-Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C09028] text-[#C09028]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#C09028]/30" />
                </div>

                <p className="text-xs sm:text-sm text-[#181D27] leading-relaxed italic mb-6">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              {/* Author Row */}
              <div className="pt-4 border-t border-gray-200/70 flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-gray-200">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-xs sm:text-sm text-[#0E1E2E]">
                      {t.name}
                    </h4>
                    {t.verifiedBuyer && (
                      <span title="Verified Customer" className="inline-flex items-center">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#535D70]">{t.role} • {t.location}</p>
                  <p className="text-[10px] text-[#C09028] font-medium mt-0.5">Purchased: {t.propertyPurchased}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
