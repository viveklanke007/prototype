"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "Properties", href: "/properties" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const waUrl = getWhatsAppLink(
    COMPANY_INFO.whatsappNumber,
    "Hi Talegaon Properties, I'm interested in property options in Talegaon Dabhade. Can you assist me?"
  );

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-[#FAFBF9]/80 backdrop-blur-xl border-b border-[#E8DBC9]/50 shadow-sm py-2" 
          : "bg-transparent border-b border-transparent py-4"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group relative z-50">
            <span className={`font-serif font-bold text-xl tracking-wider transition-colors duration-300 ${isScrolled ? 'text-[#1B5E20]' : 'text-white'}`}>
              TP
            </span>
            <span className={`transition-colors duration-300 ${isScrolled ? 'text-[#DFCCB2]' : 'text-white/30'}`}>|</span>
            <span className={`font-serif text-lg font-semibold tracking-tight transition-colors duration-300 ${isScrolled ? 'text-[#141C15]' : 'text-white'}`}>
              Talegaon Properties
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <MagneticButton key={link.name} intensity={0.2} className="px-3 py-2">
                  <Link
                    href={link.href}
                    className={`relative text-xs uppercase tracking-widest font-bold transition-colors z-10 ${
                      isScrolled
                        ? isActive ? "text-[#0F3812]" : "text-[#4E5D50] hover:text-[#0F3812]"
                        : isActive ? "text-white" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className={`absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full ${isScrolled ? 'bg-[#1B5E20]' : 'bg-white'}`}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                </MagneticButton>
              );
            })}

            {/* Primary Action Button */}
            <div className="ml-4 pl-4 border-l border-white/20">
              <MagneticButton intensity={0.1}>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 shadow-sm ${
                    isScrolled
                      ? "bg-[#1B5E20] hover:bg-[#0F3812] text-white"
                      : "bg-white/10 hover:bg-white text-white backdrop-blur-md hover:text-[#0F3812]"
                  }`}
                >
                  <MessageCircle className={`w-3.5 h-3.5 fill-current ${isScrolled ? 'text-[#A5D6A7]' : ''}`} />
                  WhatsApp
                </a>
              </MagneticButton>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-4 relative z-50">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 transition-colors ${isScrolled ? 'text-[#1B5E20]' : 'text-white'}`}
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none transition-colors ${
                mobileMenuOpen 
                  ? 'text-[#141C15]' 
                  : isScrolled ? 'text-[#141C15]' : 'text-white'
              }`}
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 w-full bg-[#FAFBF9]/95 backdrop-blur-xl border-b border-[#E8DBC9]/50 px-6 py-6 space-y-6 shadow-xl"
          >
            <div className="flex flex-col space-y-4 pb-6 border-b border-[#E8DBC9]/50">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm uppercase tracking-widest font-bold text-[#141C15] py-2 hover:text-[#1B5E20] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-[#1B5E20] text-white text-xs font-bold uppercase tracking-wider shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-current text-[#A5D6A7]" />
              WhatsApp Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
