"use client";

import React, { lazy, Suspense } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { PROPERTIES_DATA } from "@/data/properties";
import PropertyCard from "@/components/properties/PropertyCard";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

const Hero3DScene = lazy(() => import("@/components/home/Hero3DScene"));

// Fade up animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function HomePage() {
  const featured = PROPERTIES_DATA.filter((p) => p.featured).slice(0, 3);
  const waUrl = getWhatsAppLink(
    COMPANY_INFO.whatsappNumber,
    "Hi Talegaon Properties, I'm looking for a property in Talegaon Dabhade. Can you help me?"
  );

  return (
    <div className="bg-[#FAFBF9] text-[#141C15] overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] sm:min-h-[85vh] flex items-center bg-[#0F3812] text-white overflow-hidden">
        {/* Lazy loaded 3D background */}
        <Suspense fallback={<div className="absolute inset-0 bg-[#0F3812]" />}>
          <Hero3DScene />
        </Suspense>

        {/* Subtle gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F3812]/90 via-[#0F3812]/50 to-transparent pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <motion.div 
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1B5E20]/40 border border-[#A5D6A7]/20 text-xs uppercase tracking-widest font-semibold text-[#E8F5E9] mb-6 backdrop-blur-md"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#66BB6A] animate-pulse" />
              REAL ESTATE • TALEGAON DABHADE
            </motion.span>

            <motion.h1 
              variants={fadeInUp}
              className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 text-white"
            >
              Find a place you&apos;ll be proud to call home.
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-base sm:text-lg text-[#E8F5E9]/80 font-light leading-relaxed mb-10 max-w-lg"
            >
              Thoughtfully selected homes and properties across Talegaon Dabhade and surrounding areas.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4"
            >
              <MagneticButton intensity={0.1}>
                <Link
                  href="/properties"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-full bg-white hover:bg-[#FAF5EF] text-[#0F3812] text-sm font-semibold tracking-wider transition-colors duration-300 shadow-xl"
                >
                  Explore Properties
                </Link>
              </MagneticButton>
              
              <MagneticButton intensity={0.15}>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#1B5E20]/40 hover:bg-[#1B5E20]/60 text-white text-sm font-semibold tracking-wider transition-colors duration-300 border border-white/10 backdrop-blur-md"
                >
                  <MessageCircle className="w-4 h-4 text-[#A5D6A7] group-hover:scale-110 transition-transform" />
                  WhatsApp Us
                </a>
              </MagneticButton>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-24 sm:py-32 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6"
        >
          <motion.div variants={fadeInUp}>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0F3812]">
              Featured Properties
            </h2>
            <p className="text-sm sm:text-base text-[#4E5D50] mt-2 font-light">
              A selection of properties worth discovering.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Link
              href="/properties"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-[#1B5E20] hover:text-[#0F3812] transition-colors group"
            >
              View All Properties
              <span className="w-8 h-8 rounded-full bg-[#1B5E20]/10 flex items-center justify-center group-hover:bg-[#1B5E20]/20 transition-colors">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>
        </motion.div>

        {/* 3-Column Property Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featured.map((property) => (
            <motion.div key={property.id} variants={fadeInUp}>
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center sm:hidden">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-[#1B5E20]"
          >
            View All Properties <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Premium Values Section */}
      <section className="relative py-32 overflow-hidden bg-white border-y border-[#E8DBC9]/50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#FAFBF9] via-white to-white pointer-events-none" />
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
          >
            <div className="lg:col-span-5 space-y-6">
              <motion.span variants={fadeInUp} className="text-xs uppercase tracking-widest font-bold text-[#66BB6A]">
                Why Choose Us
              </motion.span>
              <motion.h2 variants={fadeInUp} className="font-serif text-3xl sm:text-5xl font-bold text-[#0F3812] leading-[1.15]">
                Local knowledge.<br />Personal service.
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-base text-[#4E5D50] leading-relaxed font-light">
                Talegaon Properties helps families and individuals discover the right homes and properties across Talegaon Dabhade and nearby areas with honest guidance and verified paperwork.
              </motion.p>
              <motion.div variants={fadeInUp} className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-[#1B5E20] hover:text-[#0F3812] transition-colors group pb-1 border-b-2 border-[#1B5E20]/20 hover:border-[#1B5E20]"
                >
                  Learn more about us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "Local Expertise", desc: "We deeply understand the Talegaon property market." },
                { title: "Honest Guidance", desc: "Clear information and straightforward communication always." },
                { title: "Personal Service", desc: "Dedicated support from property search to site visit." },
                { title: "Verified Assets", desc: "Every property goes through thorough documentation checks." }
              ].map((item, i) => (
                <motion.div 
                  key={item.title}
                  variants={fadeInUp}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="p-8 bg-[#FAFBF9] rounded-2xl border border-[#E8DBC9]/50 shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1B5E20]/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-[#1B5E20] font-serif font-bold">{i + 1}</span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#0F3812] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#4E5D50] leading-relaxed font-light">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Premium Bottom CTA */}
      <section className="relative py-32 bg-[#0F3812] text-white overflow-hidden text-center">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1B5E20] opacity-20 blur-[100px] rounded-full pointer-events-none" />
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <motion.h2 variants={fadeInUp} className="font-serif text-3xl sm:text-5xl font-bold mb-6">
            Looking for a property?
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-base sm:text-lg text-[#E8F5E9]/80 mb-10 max-w-md mx-auto font-light">
            Tell us what you&apos;re looking for and we&apos;ll help you shortlist suitable properties.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton intensity={0.1}>
              <Link
                href="/properties"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-[#0F3812] text-sm font-semibold tracking-wider transition-colors hover:bg-[#FAF5EF] shadow-lg"
              >
                Explore Properties
              </Link>
            </MagneticButton>
            <MagneticButton intensity={0.15}>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1B5E20]/30 hover:bg-[#1B5E20]/50 text-white text-sm font-semibold tracking-wider transition-colors border border-white/10 backdrop-blur-md"
              >
                <MessageCircle className="w-4 h-4 text-[#A5D6A7] group-hover:scale-110 transition-transform" />
                WhatsApp Us
              </a>
            </MagneticButton>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
