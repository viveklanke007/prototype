"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Property } from "@/data/properties";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values for 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Springs for smooth movement
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });
  
  // Transforms based on mouse position
  // Adjust the max rotation angles (e.g. 5 degrees)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-5, 5]);

  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    setIsMobile(!window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    
    // Normalize coordinates between -0.5 and 0.5
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    x.set(0);
    y.set(0);
  };

  const specText =
    property.propertyType === "Plot"
      ? `${property.areaSqFt} sq.ft. · Sanctioned NA Plot`
      : property.propertyType === "Commercial"
      ? `${property.areaSqFt} sq.ft. · Commercial Frontage`
      : `${property.bedrooms} Beds · ${property.bathrooms} Baths · ${property.areaSqFt} sq.ft.`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group perspective-1200 h-full w-full"
    >
      <motion.div 
        className="bg-white rounded-2xl overflow-hidden border border-[#E8DBC9]/50 shadow-sm hover:shadow-xl transition-shadow duration-500 flex flex-col h-full relative"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* Subtle shine effect on hover */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.1), transparent 40%)"
          }}
        />

        {/* Large Image Container */}
        <Link href={`/properties/${property.id}`} className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAFBF9] block">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
            priority={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {property.purpose === "Rent" && (
            <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[#1B5E20] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-sm z-10">
              For Rent
            </span>
          )}
        </Link>

        {/* Card Info */}
        <div 
          className="p-6 flex-1 flex flex-col justify-between"
          style={{ transform: "translateZ(30px)" }} // Pop out effect for inner content
        >
          <div>
            <span className="text-[10px] font-bold text-[#66BB6A] uppercase tracking-widest block mb-2">
              {property.location}
            </span>

            <h3 className="font-serif font-bold text-xl text-[#0F3812] group-hover:text-[#1B5E20] transition-colors leading-tight mb-2">
              <Link href={`/properties/${property.id}`}>
                {property.title}
              </Link>
            </h3>

            <div className="font-sans font-semibold text-lg text-[#1B5E20] mb-3">
              {property.priceFormatted}
            </div>

            <p className="text-xs text-[#4E5D50] mb-6 font-light">
              {specText}
            </p>
          </div>

          <div className="pt-4 border-t border-[#E8DBC9]/40">
            <Link
              href={`/properties/${property.id}`}
              className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#0F3812] bg-[#FAFBF9] hover:bg-[#1B5E20] hover:text-white transition-colors duration-300 border border-[#E8DBC9]/50"
            >
              View Property
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
