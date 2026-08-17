"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <header className="sticky top-0 z-40 bg-[#FAF5EF]/95 backdrop-blur-md border-b border-[#E8DBC9] transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="font-serif font-bold text-lg sm:text-xl tracking-wider text-[#1B5E20] group-hover:text-[#66BB6A] transition-colors">
              TP
            </span>
            <span className="text-[#DFCCB2]">|</span>
            <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-[#181E19]">
              Talegaon Properties
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-widest font-medium transition-colors ${
                    isActive
                      ? "text-[#1B5E20] font-bold border-b-2 border-[#1B5E20] pb-0.5"
                      : "text-[#4E5D50] hover:text-[#1B5E20]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Primary Action Button */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1B5E20] hover:bg-[#144718] text-white text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current text-[#A5D6A7]" />
              WhatsApp
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-[#1B5E20] hover:text-[#66BB6A] transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#181E19] hover:text-[#1B5E20] focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF5EF] border-b border-[#E8DBC9] px-6 py-6 space-y-4 animate-in fade-in duration-150">
          <div className="flex flex-col space-y-3 pb-4 border-b border-[#E8DBC9]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-wider font-medium text-[#181E19] py-1.5 hover:text-[#1B5E20]"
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
            className="w-full flex items-center justify-center gap-2 py-3 rounded-md bg-[#1B5E20] text-white text-xs font-bold uppercase tracking-wider shadow-sm"
          >
            <MessageCircle className="w-4 h-4 fill-current text-[#A5D6A7]" />
            WhatsApp Us
          </a>
        </div>
      )}
    </header>
  );
}
