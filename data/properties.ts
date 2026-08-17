export interface Property {
  id: string;
  slug: string;
  title: string;
  location: string;
  microLocation: string;
  price: number;
  priceFormatted: string;
  propertyType: "Apartment" | "Villa" | "Plot" | "Commercial" | "Penthouse";
  purpose: "Buy" | "Rent" | "Commercial";
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  parking: string;
  possession: string;
  featured: boolean;
  images: string[];
  description: string;
  highlights: string[];
}

export const PROPERTIES_DATA: Property[] = [
  {
    id: "1",
    slug: "modern-2-bhk-apartment-talegaon-dabhade",
    title: "Modern 2 BHK Apartment",
    location: "Talegaon Dabhade",
    microLocation: "Near Talegaon Lake, Talegaon Dabhade",
    price: 4800000,
    priceFormatted: "₹48 Lakh",
    propertyType: "Apartment",
    purpose: "Buy",
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 980,
    parking: "Covered Parking",
    possession: "Ready to Move",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "An elegant 2 BHK residence designed for comfortable modern living, located in a well-connected part of Talegaon Dabhade with unblocked hillside views.",
    highlights: [
      "Spacious living room with private balcony",
      "Modular kitchen with granite platform",
      "Abundant natural light and cross ventilation",
      "Dedicated covered car parking",
      "24/7 Gated security",
      "Nearby schools and daily market",
      "Easy transport and railway access"
    ]
  },
  {
    id: "2",
    slug: "spacious-3-bhk-family-home-somatane",
    title: "Spacious 3 BHK Family Home",
    location: "Somatane",
    microLocation: "Somatane Phata, Old Pune-Mumbai Highway",
    price: 7200000,
    priceFormatted: "₹72 Lakh",
    propertyType: "Villa",
    purpose: "Buy",
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 1420,
    parking: "2 Car Parking",
    possession: "Ready to Move",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "An independent 3 BHK duplex home featuring a private garden, open terrace, and peaceful surroundings in Somatane, just 5 minutes from the Expressway.",
    highlights: [
      "Private garden and open terrace",
      "Spacious bedrooms with attached baths",
      "Double height living and dining area",
      "Dedicated dual car parking",
      "Gated community with 24/7 security",
      "5 mins to Mumbai-Pune Expressway"
    ]
  },
  {
    id: "3",
    slug: "premium-2-bhk-residence-talegaon-midc-road",
    title: "Premium 2 BHK Residence",
    location: "Talegaon MIDC Road",
    microLocation: "MIDC Corridor, Talegaon Dabhade",
    price: 5500000,
    priceFormatted: "₹55 Lakh",
    propertyType: "Apartment",
    purpose: "Buy",
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1050,
    parking: "Reserved Parking",
    possession: "Under Construction",
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "A contemporary apartment within a gated township featuring lifestyle amenities, landscaped open spaces, and direct connectivity to Talegaon MIDC.",
    highlights: [
      "High-rise with scenic mountain views",
      "Modern clubhouse and fitness area",
      "Energy-efficient architecture",
      "High rental yield potential",
      "Close to major engineering hubs"
    ]
  },
  {
    id: "4",
    slug: "residential-na-plot-talegaon-urse",
    title: "Residential NA Plot",
    location: "Talegaon",
    microLocation: "Urse - Talegaon Green Belt",
    price: 3500000,
    priceFormatted: "₹35 Lakh",
    propertyType: "Plot",
    purpose: "Buy",
    bedrooms: 0,
    bathrooms: 0,
    areaSqFt: 1500,
    parking: "On-site Space",
    possession: "Immediate",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Clear-title collector sanctioned Non-Agricultural residential plot in a peaceful bungalow layout ready for immediate construction.",
    highlights: [
      "100% Clear Title with individual 7/12 extract",
      "Sanctioned residential layout with 1.4 FSI",
      "Internal tar roads and electricity ready",
      "Scenic mountain backdrop"
    ]
  },
  {
    id: "5",
    slug: "cozy-1-bhk-starter-home-talegaon-station",
    title: "Cozy 1 BHK Starter Home",
    location: "Talegaon Dabhade",
    microLocation: "Station Road, Talegaon Dabhade",
    price: 2850000,
    priceFormatted: "₹28.5 Lakh",
    propertyType: "Apartment",
    purpose: "Buy",
    bedrooms: 1,
    bathrooms: 1,
    areaSqFt: 560,
    parking: "Dedicated 2-Wheeler / Car",
    possession: "Ready to Move",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Compact and well-maintained 1 BHK apartment situated in the heart of Talegaon town, within 5 minutes walking distance of the railway station.",
    highlights: [
      "5-minute walk to Talegaon Railway Station",
      "Ready to move in with clean interiors",
      "Low monthly maintenance",
      "Municipal water supply"
    ]
  },
  {
    id: "6",
    slug: "luxury-4-bhk-hillview-penthouse-gahunje",
    title: "Luxury 4 BHK Hillview Penthouse",
    location: "Gahunje",
    microLocation: "Expressway Corridor, Gahunje",
    price: 13500000,
    priceFormatted: "₹1.35 Cr",
    propertyType: "Penthouse",
    purpose: "Buy",
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 2280,
    parking: "2 Covered Bays",
    possession: "Ready to Move",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "An exceptional top-floor duplex penthouse with panoramic Sahyadri mountain views, private open sky deck, and expansive living spaces.",
    highlights: [
      "Top-floor duplex with 270-degree hill views",
      "Private open sky terrace",
      "Double-height living room ceiling",
      "15 minutes signal-free drive to Hinjewadi"
    ]
  },
  {
    id: "7",
    slug: "prime-commercial-showroom-vadgaon",
    title: "Prime Commercial Showroom",
    location: "Vadgaon",
    microLocation: "Main Highway Junction, Vadgaon",
    price: 8500000,
    priceFormatted: "₹85 Lakh",
    propertyType: "Commercial",
    purpose: "Commercial",
    bedrooms: 0,
    bathrooms: 2,
    areaSqFt: 1150,
    parking: "Customer Front Parking",
    possession: "Ready to Move",
    featured: false,
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "High-visibility ground floor commercial space with 35-foot glass frontage on the main arterial corridor, ideal for retail, clinics, or corporate offices.",
    highlights: [
      "Direct main road frontage",
      "14 ft clear ceiling height",
      "Sanctioned commercial 3-phase power",
      "High daily vehicular traffic"
    ]
  }
];
